/**
 * Feedback definitions for Mixxx Companion module
 *
 * Provides visual feedback indicators including:
 * - Deck playback state (playing, paused, stopped)
 * - Deck sync and keylock states
 * - Track loaded status
 * - AutoDJ enabled/disabled state
 * - Connection status
 */

const { combineRgb } = require('@companion-module/base')
const { deckChoices } = require('./choices')

// Color definitions for consistent styling
const COLORS = {
	GREEN: combineRgb(0, 255, 0),
	RED: combineRgb(255, 0, 0),
	BLUE: combineRgb(0, 128, 255),
	YELLOW: combineRgb(255, 255, 0),
	ORANGE: combineRgb(255, 165, 0),
	PURPLE: combineRgb(128, 0, 255),
	WHITE: combineRgb(255, 255, 255),
	BLACK: combineRgb(0, 0, 0),
	DARK_GRAY: combineRgb(48, 48, 48),
	GRAY: combineRgb(128, 128, 128),
	DARK_GREEN: combineRgb(0, 128, 0),
	DARK_RED: combineRgb(128, 0, 0),
}

/**
 * Get feedback definitions for the module
 * @param {Object} instance - Module instance reference
 * @returns {Object} Feedback definitions object
 */
function getFeedbacks(instance) {
	return {
		// ==================== DECK PLAY STATE ====================

		deck_playing: {
			type: 'boolean',
			name: 'Deck: Playing',
			description: 'Indicates when a deck is currently playing',
			options: [
				{
					type: 'dropdown',
					id: 'deck',
					label: 'Deck',
					choices: deckChoices(),
					default: '1',
				},
			],
			defaultStyle: {
				bgcolor: COLORS.GREEN,
				color: COLORS.BLACK,
			},
			callback: (feedback) => {
				const deckState = instance.getDeckState(feedback.options.deck)
				return deckState?.playing === true
			},
		},

		deck_paused: {
			type: 'boolean',
			name: 'Deck: Paused',
			description: 'Indicates when a deck is paused (track loaded but not playing)',
			options: [
				{
					type: 'dropdown',
					id: 'deck',
					label: 'Deck',
					choices: deckChoices(),
					default: '1',
				},
			],
			defaultStyle: {
				bgcolor: COLORS.ORANGE,
				color: COLORS.BLACK,
			},
			callback: (feedback) => {
				const deckState = instance.getDeckState(feedback.options.deck)
				return deckState?.track_loaded === true && deckState?.playing === false
			},
		},

		deck_stopped: {
			type: 'boolean',
			name: 'Deck: Stopped',
			description: 'Indicates when a deck has no track loaded',
			options: [
				{
					type: 'dropdown',
					id: 'deck',
					label: 'Deck',
					choices: deckChoices(),
					default: '1',
				},
			],
			defaultStyle: {
				bgcolor: COLORS.DARK_GRAY,
				color: COLORS.WHITE,
			},
			callback: (feedback) => {
				const deckState = instance.getDeckState(feedback.options.deck)
				return deckState?.track_loaded === false
			},
		},

		// ==================== DECK TRACK LOADED ====================

		deck_track_loaded: {
			type: 'boolean',
			name: 'Deck: Track Loaded',
			description: 'Indicates when a deck has a track loaded',
			options: [
				{
					type: 'dropdown',
					id: 'deck',
					label: 'Deck',
					choices: deckChoices(),
					default: '1',
				},
			],
			defaultStyle: {
				bgcolor: COLORS.BLUE,
				color: COLORS.WHITE,
			},
			callback: (feedback) => {
				const deckState = instance.getDeckState(feedback.options.deck)
				return deckState?.track_loaded === true
			},
		},

		// ==================== DECK SYNC STATE ====================

		deck_sync_enabled: {
			type: 'boolean',
			name: 'Deck: Sync Enabled',
			description: 'Indicates when sync mode is enabled on a deck',
			options: [
				{
					type: 'dropdown',
					id: 'deck',
					label: 'Deck',
					choices: deckChoices(),
					default: '1',
				},
			],
			defaultStyle: {
				bgcolor: COLORS.PURPLE,
				color: COLORS.WHITE,
			},
			callback: (feedback) => {
				const deckState = instance.getDeckState(feedback.options.deck)
				return deckState?.sync === true
			},
		},

		// ==================== DECK KEYLOCK STATE ====================

		deck_keylock_enabled: {
			type: 'boolean',
			name: 'Deck: Keylock Enabled',
			description: 'Indicates when keylock is enabled on a deck',
			options: [
				{
					type: 'dropdown',
					id: 'deck',
					label: 'Deck',
					choices: deckChoices(),
					default: '1',
				},
			],
			defaultStyle: {
				bgcolor: COLORS.YELLOW,
				color: COLORS.BLACK,
			},
			callback: (feedback) => {
				const deckState = instance.getDeckState(feedback.options.deck)
				return deckState?.keylock === true
			},
		},

		// ==================== DECK LOOP STATE ====================

		deck_loop_enabled: {
			type: 'boolean',
			name: 'Deck: Loop Enabled',
			description: 'Indicates when a loop is active on a deck',
			options: [
				{
					type: 'dropdown',
					id: 'deck',
					label: 'Deck',
					choices: deckChoices(),
					default: '1',
				},
			],
			defaultStyle: {
				bgcolor: COLORS.ORANGE,
				color: COLORS.BLACK,
			},
			callback: (feedback) => {
				const deckState = instance.getDeckState(feedback.options.deck)
				return deckState?.loop_enabled === true
			},
		},

		// ==================== DECK PFL STATE ====================

		deck_pfl_enabled: {
			type: 'boolean',
			name: 'Deck: PFL Enabled',
			description: 'Indicates when headphone cue (PFL) is enabled on a deck',
			options: [
				{
					type: 'dropdown',
					id: 'deck',
					label: 'Deck',
					choices: deckChoices(),
					default: '1',
				},
			],
			defaultStyle: {
				bgcolor: COLORS.BLUE,
				color: COLORS.WHITE,
			},
			callback: (feedback) => {
				const deckState = instance.getDeckState(feedback.options.deck)
				return deckState?.pfl === true
			},
		},

		// ==================== AUTODJ STATE ====================

		autodj_enabled: {
			type: 'boolean',
			name: 'AutoDJ: Enabled',
			description: 'Indicates when AutoDJ mode is enabled',
			options: [],
			defaultStyle: {
				bgcolor: COLORS.GREEN,
				color: COLORS.BLACK,
			},
			callback: () => {
				return instance.state.autodj?.enabled === true
			},
		},

		autodj_disabled: {
			type: 'boolean',
			name: 'AutoDJ: Disabled',
			description: 'Indicates when AutoDJ mode is disabled',
			options: [],
			defaultStyle: {
				bgcolor: COLORS.RED,
				color: COLORS.WHITE,
			},
			callback: () => {
				return instance.state.autodj?.enabled === false
			},
		},

		// ==================== RECORDING STATE ====================

		recording_active: {
			type: 'boolean',
			name: 'Recording: Active',
			description: 'Indicates when recording is active',
			options: [],
			defaultStyle: {
				bgcolor: COLORS.RED,
				color: COLORS.WHITE,
			},
			callback: () => {
				return instance.state.recording?.active === true
			},
		},

		// ==================== BROADCAST STATE ====================

		broadcast_active: {
			type: 'boolean',
			name: 'Broadcast: Active',
			description: 'Indicates when broadcast/streaming is active',
			options: [],
			defaultStyle: {
				bgcolor: COLORS.PURPLE,
				color: COLORS.WHITE,
			},
			callback: () => {
				return instance.state.broadcast?.active === true
			},
		},

		// ==================== CONNECTION STATE ====================

		connected: {
			type: 'boolean',
			name: 'Connection: Connected',
			description: 'Indicates successful connection to Mixxx API',
			options: [],
			defaultStyle: {
				bgcolor: COLORS.GREEN,
				color: COLORS.BLACK,
			},
			callback: () => {
				return instance.state.connected === true
			},
		},

		disconnected: {
			type: 'boolean',
			name: 'Connection: Disconnected',
			description: 'Indicates failed connection to Mixxx API',
			options: [],
			defaultStyle: {
				bgcolor: COLORS.RED,
				color: COLORS.WHITE,
			},
			callback: () => {
				return instance.state.connected === false
			},
		},

		// ==================== ADVANCED FEEDBACKS ====================

		deck_play_state: {
			type: 'advanced',
			name: 'Deck: Play State (Advanced)',
			description: 'Shows different colors for playing, paused, and stopped states',
			options: [
				{
					type: 'dropdown',
					id: 'deck',
					label: 'Deck',
					choices: deckChoices(),
					default: '1',
				},
				{
					type: 'colorpicker',
					id: 'color_playing',
					label: 'Playing Color',
					default: COLORS.GREEN,
				},
				{
					type: 'colorpicker',
					id: 'color_paused',
					label: 'Paused Color',
					default: COLORS.ORANGE,
				},
				{
					type: 'colorpicker',
					id: 'color_stopped',
					label: 'Stopped Color',
					default: COLORS.DARK_GRAY,
				},
			],
			callback: (feedback) => {
				const deckState = instance.getDeckState(feedback.options.deck)

				if (deckState?.playing) {
					return { bgcolor: feedback.options.color_playing, color: COLORS.BLACK }
				} else if (deckState?.track_loaded) {
					return { bgcolor: feedback.options.color_paused, color: COLORS.BLACK }
				} else {
					return { bgcolor: feedback.options.color_stopped, color: COLORS.WHITE }
				}
			},
		},

		autodj_state: {
			type: 'advanced',
			name: 'AutoDJ: State (Advanced)',
			description: 'Shows different colors for AutoDJ enabled/disabled',
			options: [
				{
					type: 'colorpicker',
					id: 'color_enabled',
					label: 'Enabled Color',
					default: COLORS.GREEN,
				},
				{
					type: 'colorpicker',
					id: 'color_disabled',
					label: 'Disabled Color',
					default: COLORS.DARK_GRAY,
				},
			],
			callback: (feedback) => {
				const isEnabled = instance.state.autodj?.enabled

				if (isEnabled) {
					return { bgcolor: feedback.options.color_enabled, color: COLORS.BLACK }
				} else {
					return { bgcolor: feedback.options.color_disabled, color: COLORS.WHITE }
				}
			},
		},

		connection_state: {
			type: 'advanced',
			name: 'Connection: State (Advanced)',
			description: 'Shows different colors for connected/disconnected states',
			options: [
				{
					type: 'colorpicker',
					id: 'color_connected',
					label: 'Connected Color',
					default: COLORS.GREEN,
				},
				{
					type: 'colorpicker',
					id: 'color_disconnected',
					label: 'Disconnected Color',
					default: COLORS.RED,
				},
			],
			callback: (feedback) => {
				if (instance.state.connected) {
					return { bgcolor: feedback.options.color_connected, color: COLORS.BLACK }
				} else {
					return { bgcolor: feedback.options.color_disconnected, color: COLORS.WHITE }
				}
			},
		},
	}
}

module.exports = {
	getFeedbacks,
	COLORS,
}
