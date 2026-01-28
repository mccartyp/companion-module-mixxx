/**
 * Variable definitions for Mixxx Companion module
 *
 * Provides exported variables for use in button text and expressions:
 * - Deck states (playing, track info, position, BPM)
 * - AutoDJ state and queue info
 * - Connection status
 * - Master/mixer states
 */

/**
 * Get variable definitions for the module
 * @returns {Array} Array of variable definition objects
 */
function getVariableDefinitions() {
	const variables = []

	// Connection variables
	variables.push(
		{ variableId: 'connected', name: 'Connection Status' },
		{ variableId: 'mixxx_version', name: 'Mixxx Version' },
		{ variableId: 'api_ready', name: 'API Ready Status' }
	)

	// Deck variables for decks 1-4
	for (let deck = 1; deck <= 4; deck++) {
		variables.push(
			{ variableId: `deck${deck}_playing`, name: `Deck ${deck} Playing` },
			{ variableId: `deck${deck}_track_loaded`, name: `Deck ${deck} Track Loaded` },
			{ variableId: `deck${deck}_title`, name: `Deck ${deck} Track Title` },
			{ variableId: `deck${deck}_artist`, name: `Deck ${deck} Track Artist` },
			{ variableId: `deck${deck}_album`, name: `Deck ${deck} Track Album` },
			{ variableId: `deck${deck}_duration`, name: `Deck ${deck} Track Duration` },
			{ variableId: `deck${deck}_duration_formatted`, name: `Deck ${deck} Duration (MM:SS)` },
			{ variableId: `deck${deck}_position`, name: `Deck ${deck} Position (0-1)` },
			{ variableId: `deck${deck}_position_formatted`, name: `Deck ${deck} Position (MM:SS)` },
			{ variableId: `deck${deck}_remaining_formatted`, name: `Deck ${deck} Remaining (MM:SS)` },
			{ variableId: `deck${deck}_bpm`, name: `Deck ${deck} BPM` },
			{ variableId: `deck${deck}_key`, name: `Deck ${deck} Key` },
			{ variableId: `deck${deck}_rate`, name: `Deck ${deck} Rate/Pitch` },
			{ variableId: `deck${deck}_volume`, name: `Deck ${deck} Volume` },
			{ variableId: `deck${deck}_gain`, name: `Deck ${deck} Gain` },
			{ variableId: `deck${deck}_sync`, name: `Deck ${deck} Sync Enabled` },
			{ variableId: `deck${deck}_keylock`, name: `Deck ${deck} Keylock Enabled` },
			{ variableId: `deck${deck}_loop_enabled`, name: `Deck ${deck} Loop Enabled` },
			{ variableId: `deck${deck}_pfl`, name: `Deck ${deck} PFL/Headphone Cue` }
		)
	}

	// AutoDJ variables
	variables.push(
		{ variableId: 'autodj_enabled', name: 'AutoDJ Enabled' },
		{ variableId: 'autodj_queue_size', name: 'AutoDJ Queue Size' },
		{ variableId: 'autodj_next_track', name: 'AutoDJ Next Track' },
		{ variableId: 'autodj_next_artist', name: 'AutoDJ Next Artist' }
	)

	// Master variables
	variables.push(
		{ variableId: 'master_gain', name: 'Master Gain' },
		{ variableId: 'crossfader', name: 'Crossfader Position' }
	)

	// Playlist variables
	variables.push(
		{ variableId: 'playlist_count', name: 'Number of Playlists' },
		{ variableId: 'active_playlist_id', name: 'Active Playlist ID' },
		{ variableId: 'active_playlist_name', name: 'Active Playlist Name' }
	)

	// Recording and broadcast
	variables.push(
		{ variableId: 'recording_active', name: 'Recording Active' },
		{ variableId: 'broadcast_active', name: 'Broadcast Active' }
	)

	return variables
}

/**
 * Format seconds to MM:SS or HH:MM:SS string
 * @param {number} seconds - Duration in seconds
 * @returns {string} Formatted time string
 */
function formatTime(seconds) {
	if (seconds === undefined || seconds === null || isNaN(seconds)) {
		return '--:--'
	}

	const totalSeconds = Math.floor(seconds)
	const hours = Math.floor(totalSeconds / 3600)
	const minutes = Math.floor((totalSeconds % 3600) / 60)
	const secs = totalSeconds % 60

	if (hours > 0) {
		return `${hours}:${String(minutes).padStart(2, '0')}:${String(secs).padStart(2, '0')}`
	}
	return `${minutes}:${String(secs).padStart(2, '0')}`
}

/**
 * Update variables from current state
 * @param {Object} instance - Module instance reference
 * @param {Object} state - Current state object
 */
function updateVariables(instance, state) {
	const values = {}

	// Connection variables
	values['connected'] = state.connected ? 'Yes' : 'No'
	values['mixxx_version'] = state.app?.version || 'Unknown'
	values['api_ready'] = state.ready ? 'Yes' : 'No'

	// Deck variables
	if (state.decks) {
		for (let deck = 1; deck <= 4; deck++) {
			const deckState = state.decks[deck]
			const prefix = `deck${deck}_`

			if (deckState) {
				values[prefix + 'playing'] = deckState.playing ? 'Yes' : 'No'
				values[prefix + 'track_loaded'] = deckState.track_loaded ? 'Yes' : 'No'

				// Track info
				const track = deckState.track
				values[prefix + 'title'] = track?.title || ''
				values[prefix + 'artist'] = track?.artist || ''
				values[prefix + 'album'] = track?.album || ''
				values[prefix + 'bpm'] = track?.bpm ? track.bpm.toFixed(1) : ''
				values[prefix + 'key'] = track?.key || ''

				// Duration and position
				const duration = deckState.duration || 0
				const position = deckState.position || 0
				const currentTime = duration * position
				const remaining = duration - currentTime

				values[prefix + 'duration'] = duration.toFixed(1)
				values[prefix + 'duration_formatted'] = formatTime(duration)
				values[prefix + 'position'] = position.toFixed(3)
				values[prefix + 'position_formatted'] = formatTime(currentTime)
				values[prefix + 'remaining_formatted'] = formatTime(remaining)

				// Mixer state
				values[prefix + 'rate'] = deckState.rate ? deckState.rate.toFixed(2) : '0.00'
				values[prefix + 'volume'] = deckState.volume ? deckState.volume.toFixed(2) : '0.00'
				values[prefix + 'gain'] = deckState.gain ? deckState.gain.toFixed(2) : '0.00'

				// Feature states
				values[prefix + 'sync'] = deckState.sync ? 'On' : 'Off'
				values[prefix + 'keylock'] = deckState.keylock ? 'On' : 'Off'
				values[prefix + 'loop_enabled'] = deckState.loop_enabled ? 'On' : 'Off'
				values[prefix + 'pfl'] = deckState.pfl ? 'On' : 'Off'
			} else {
				// Default values for empty deck
				values[prefix + 'playing'] = 'No'
				values[prefix + 'track_loaded'] = 'No'
				values[prefix + 'title'] = ''
				values[prefix + 'artist'] = ''
				values[prefix + 'album'] = ''
				values[prefix + 'bpm'] = ''
				values[prefix + 'key'] = ''
				values[prefix + 'duration'] = '0'
				values[prefix + 'duration_formatted'] = '--:--'
				values[prefix + 'position'] = '0'
				values[prefix + 'position_formatted'] = '--:--'
				values[prefix + 'remaining_formatted'] = '--:--'
				values[prefix + 'rate'] = '0.00'
				values[prefix + 'volume'] = '0.00'
				values[prefix + 'gain'] = '0.00'
				values[prefix + 'sync'] = 'Off'
				values[prefix + 'keylock'] = 'Off'
				values[prefix + 'loop_enabled'] = 'Off'
				values[prefix + 'pfl'] = 'Off'
			}
		}
	}

	// AutoDJ variables
	if (state.autodj) {
		values['autodj_enabled'] = state.autodj.enabled ? 'Yes' : 'No'
		values['autodj_queue_size'] = state.autodj.queue_size ?? 0

		// Next track info from queue
		const nextTrack = state.autodj.queue?.[0]
		if (nextTrack?.track) {
			values['autodj_next_track'] = nextTrack.track.title || ''
			values['autodj_next_artist'] = nextTrack.track.artist || ''
		} else {
			values['autodj_next_track'] = ''
			values['autodj_next_artist'] = ''
		}
	} else {
		values['autodj_enabled'] = 'No'
		values['autodj_queue_size'] = 0
		values['autodj_next_track'] = ''
		values['autodj_next_artist'] = ''
	}

	// Master variables
	if (state.mixer) {
		values['master_gain'] = state.mixer.gain ? state.mixer.gain.toFixed(2) : '1.00'
		values['crossfader'] = state.mixer.crossfader ? state.mixer.crossfader.toFixed(2) : '0.00'
	} else {
		values['master_gain'] = '1.00'
		values['crossfader'] = '0.00'
	}

	// Playlist variables
	if (state.playlists) {
		values['playlist_count'] = state.playlists.playlists?.length ?? 0
		values['active_playlist_id'] = state.playlists.active_playlist_id ?? ''

		// Find active playlist name
		const activePlaylist = state.playlists.playlists?.find(
			(p) => p.id === state.playlists.active_playlist_id
		)
		values['active_playlist_name'] = activePlaylist?.name || ''
	} else {
		values['playlist_count'] = 0
		values['active_playlist_id'] = ''
		values['active_playlist_name'] = ''
	}

	// Recording and broadcast
	values['recording_active'] = state.recording?.active ? 'Yes' : 'No'
	values['broadcast_active'] = state.broadcast?.active ? 'Yes' : 'No'

	// Set all variables at once
	instance.setVariableValues(values)
}

module.exports = {
	getVariableDefinitions,
	updateVariables,
	formatTime,
}
