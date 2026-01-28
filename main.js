/**
 * Mixxx Companion Module
 *
 * Provides Bitfocus Companion integration with Mixxx DJ software via its REST API.
 * Supports playback control for 4 decks, AutoDJ management, playlist operations,
 * and comprehensive status feedback.
 *
 * @author Bitfocus AS
 * @version 1.0.0
 * @license MIT
 */

const { InstanceBase, InstanceStatus, runEntrypoint } = require('@companion-module/base')
const { getConfigFields, validateConfig, getDefaultPort } = require('./config')
const { MixxxHttpClient } = require('./http')
const { getActions } = require('./actions')
const { getFeedbacks } = require('./feedbacks')
const { getPresets } = require('./presets')
const { getVariableDefinitions, updateVariables } = require('./variables')
const { getUpgradeScripts } = require('./upgrade')

/**
 * Main module instance class for Mixxx integration
 */
class MixxxInstance extends InstanceBase {
	/**
	 * Create a new Mixxx instance
	 * @param {Object} internal - Internal Companion data
	 */
	constructor(internal) {
		super(internal)

		// HTTP client for API communication
		this.httpClient = null

		// Current state cache
		this.state = {
			connected: false,
			ready: false,
			app: null,
			decks: {},
			mixer: null,
			autodj: null,
			playlists: null,
			recording: null,
			broadcast: null,
		}

		// Polling timer
		this.pollTimer = null

		// Flag to indicate status refresh is needed
		this._needsStatusRefresh = false
	}

	/**
	 * Initialize the module instance
	 * @param {Object} config - User configuration
	 */
	async init(config) {
		this.config = config

		// Initialize HTTP client
		this.httpClient = new MixxxHttpClient(this)

		// Set up module components
		this.setActionDefinitions(getActions(this))
		this.setFeedbackDefinitions(getFeedbacks(this))
		this.setPresetDefinitions(getPresets(this))
		this.setVariableDefinitions(getVariableDefinitions())

		// Apply configuration and start polling
		await this.configUpdated(config)
	}

	/**
	 * Handle configuration updates
	 * @param {Object} config - New configuration
	 */
	async configUpdated(config) {
		// Store the new config
		this.config = config

		// Validate configuration
		const validation = validateConfig(config)
		if (!validation.isValid) {
			this.updateStatus(InstanceStatus.BadConfig, validation.error)
			return
		}

		// Stop existing polling
		this.stopPolling()

		// Update HTTP client configuration
		this.httpClient.updateConfig(config)

		// Start polling
		this.updateStatus(InstanceStatus.Connecting)
		await this.startPolling()
	}

	/**
	 * Start status polling
	 */
	async startPolling() {
		// Clear any existing timer
		this.stopPolling()

		// Perform initial status refresh
		await this.refreshStatus()

		// Set up polling interval
		const interval = this.config.pollInterval || 1000
		this.pollTimer = setInterval(async () => {
			await this.refreshStatus()
		}, interval)

		this.log('debug', `Status polling started with ${interval}ms interval`)
	}

	/**
	 * Stop status polling
	 */
	stopPolling() {
		if (this.pollTimer) {
			clearInterval(this.pollTimer)
			this.pollTimer = null
			this.log('debug', 'Status polling stopped')
		}
	}

	/**
	 * Refresh status from Mixxx API
	 */
	async refreshStatus() {
		try {
			const response = await this.httpClient.get('/api/v1/status')

			// Update state from response
			this.state.connected = true
			this.state.ready = response.data?.ready ?? true
			this.state.app = response.data?.app
			this.state.mixer = response.data?.mixer
			this.state.autodj = response.data?.autodj
			this.state.recording = response.data?.recording
			this.state.broadcast = response.data?.broadcast

			// Process deck data
			if (response.data?.decks) {
				this.processDeckData(response.data.decks)
			}

			// Update connection status
			this.updateStatus(InstanceStatus.Ok)

			// Update variables and feedbacks
			updateVariables(this, this.state)
			this.checkFeedbacks()
		} catch (error) {
			this.handleConnectionError(error)
		}
	}

	/**
	 * Refresh playlists from Mixxx API
	 */
	async refreshPlaylists() {
		try {
			const response = await this.httpClient.get('/api/v1/playlists')
			this.state.playlists = response.data
			updateVariables(this, this.state)
			this.log('debug', `Refreshed playlists: ${response.data?.playlists?.length ?? 0} found`)
		} catch (error) {
			this.log('warn', `Failed to refresh playlists: ${error.message}`)
		}
	}

	/**
	 * Process deck data from API response
	 * @param {Array} decks - Array of deck objects from API
	 */
	processDeckData(decks) {
		// Reset deck state
		this.state.decks = {}

		// Process each deck
		for (const deck of decks) {
			const deckNum = deck.deck
			if (deckNum >= 1 && deckNum <= 4) {
				this.state.decks[deckNum] = {
					deck: deckNum,
					group: deck.group,
					playing: deck.playing ?? false,
					track_loaded: deck.track_loaded ?? false,
					position: deck.position ?? 0,
					duration: deck.duration ?? 0,
					rate: deck.rate ?? 0,
					gain: deck.gain ?? 1,
					volume: deck.volume ?? 1,
					sync: deck.sync ?? false,
					keylock: deck.keylock ?? false,
					loop_enabled: deck.loop_enabled ?? false,
					pfl: deck.pfl ?? false,
					track: deck.track || null,
				}
			}
		}
	}

	/**
	 * Handle connection errors
	 * @param {Error} error - The error that occurred
	 */
	handleConnectionError(error) {
		this.state.connected = false

		// Determine error type and set appropriate status
		if (error.code === 'ECONNREFUSED') {
			this.updateStatus(InstanceStatus.ConnectionFailure, 'Connection refused')
			this.log('warn', 'Connection refused - is Mixxx running with REST API enabled?')
		} else if (error.code === 'ETIMEDOUT') {
			this.updateStatus(InstanceStatus.ConnectionFailure, 'Connection timeout')
			this.log('warn', 'Connection timeout - check host and port settings')
		} else if (error.status === 401) {
			this.updateStatus(InstanceStatus.AuthenticationFailure, 'Invalid token')
			this.log('error', 'Authentication failed - check bearer token')
		} else if (error.status === 403) {
			this.updateStatus(InstanceStatus.AuthenticationFailure, 'Insufficient permissions')
			this.log('error', 'Token lacks required scopes')
		} else {
			this.updateStatus(InstanceStatus.UnknownError, error.message)
			this.log('error', `Connection error: ${error.message}`)
		}

		// Update variables to reflect disconnected state
		updateVariables(this, this.state)
		this.checkFeedbacks()
	}

	/**
	 * Get the current state for a specific deck
	 * @param {string|number} deck - Deck number (1-4)
	 * @returns {Object|null} Deck state or null if not available
	 */
	getDeckState(deck) {
		const deckNum = parseInt(deck, 10)
		return this.state.decks[deckNum] || null
	}

	/**
	 * Send a control command to Mixxx
	 * @param {Object} command - Command object
	 */
	async sendControlCommand(command) {
		try {
			const response = await this.httpClient.post('/api/v1/control', command)

			// Check for multi-status response (some commands may have failed)
			if (response.isMultiStatus && response.data?.results) {
				const errors = response.data.results.filter((r) => r.status >= 400)
				if (errors.length > 0) {
					this.log('warn', `Some control commands failed: ${JSON.stringify(errors)}`)
				}
			}

			// Flag that we need to refresh status
			this._needsStatusRefresh = true
			this.log('debug', `Control command sent: ${JSON.stringify(command)}`)
		} catch (error) {
			this.log('error', `Control command failed: ${error.message}`)
			throw error
		}
	}

	/**
	 * Send an AutoDJ action to Mixxx
	 * @param {Object} action - Action object with action field
	 */
	async sendAutoDjAction(action) {
		try {
			await this.httpClient.post('/api/v1/autodj', action)
			this._needsStatusRefresh = true
			this.log('debug', `AutoDJ action sent: ${action.action}`)
		} catch (error) {
			this.log('error', `AutoDJ action failed: ${error.message}`)
			throw error
		}
	}

	/**
	 * Send a playlist action to Mixxx
	 * @param {Object} action - Action object with action field
	 */
	async sendPlaylistAction(action) {
		try {
			await this.httpClient.post('/api/v1/playlists', action)
			this._needsStatusRefresh = true
			this.log('debug', `Playlist action sent: ${action.action}`)
		} catch (error) {
			this.log('error', `Playlist action failed: ${error.message}`)
			throw error
		}
	}

	/**
	 * Get configuration field definitions
	 * @returns {Array} Configuration field definitions
	 */
	getConfigFields() {
		return getConfigFields()
	}

	/**
	 * Clean up resources when module is destroyed
	 */
	async destroy() {
		this.log('debug', 'Destroying Mixxx module instance')

		// Stop polling
		this.stopPolling()

		// Clean up HTTP client
		if (this.httpClient) {
			this.httpClient.destroy()
			this.httpClient = null
		}

		// Clear state
		this.state = {
			connected: false,
			ready: false,
			app: null,
			decks: {},
			mixer: null,
			autodj: null,
			playlists: null,
			recording: null,
			broadcast: null,
		}
	}
}

// Run the module
runEntrypoint(MixxxInstance, getUpgradeScripts())
