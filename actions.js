/**
 * Action definitions for Mixxx Companion module
 *
 * Provides all controllable actions including:
 * - Deck playback control (play, pause, toggle, seek)
 * - Deck controls (sync, keylock, cue, hotcues)
 * - Mixer controls (volume, gain, crossfader)
 * - AutoDJ control (enable, disable, skip, fade, shuffle)
 * - Playlist management (load to AutoDJ queue)
 */

const { deckChoices, deckGroupChoices, allGroupChoices, playbackCommandChoices, autoDjActionChoices, playlistPositionChoices, deckToGroup } = require('./choices')

/**
 * Get action definitions for the module
 * @param {Object} instance - Module instance reference
 * @returns {Object} Action definitions object
 */
function getActions(instance) {
	return {
		// ==================== DECK PLAYBACK CONTROLS ====================

		deck_play: {
			name: 'Deck: Play',
			description: 'Start playback on a deck',
			options: [
				{
					type: 'dropdown',
					id: 'deck',
					label: 'Deck',
					choices: deckChoices(),
					default: '1',
				},
			],
			callback: async (action) => {
				await instance.sendControlCommand({ command: 'play', deck: parseInt(action.options.deck, 10) })
			},
		},

		deck_pause: {
			name: 'Deck: Pause',
			description: 'Pause playback on a deck',
			options: [
				{
					type: 'dropdown',
					id: 'deck',
					label: 'Deck',
					choices: deckChoices(),
					default: '1',
				},
			],
			callback: async (action) => {
				await instance.sendControlCommand({ command: 'pause', deck: parseInt(action.options.deck, 10) })
			},
		},

		deck_toggle: {
			name: 'Deck: Toggle Play/Pause',
			description: 'Toggle playback state on a deck',
			options: [
				{
					type: 'dropdown',
					id: 'deck',
					label: 'Deck',
					choices: deckChoices(),
					default: '1',
				},
			],
			callback: async (action) => {
				await instance.sendControlCommand({ command: 'toggle', deck: parseInt(action.options.deck, 10) })
			},
		},

		deck_stop: {
			name: 'Deck: Stop',
			description: 'Stop playback and return to cue point',
			options: [
				{
					type: 'dropdown',
					id: 'deck',
					label: 'Deck',
					choices: deckChoices(),
					default: '1',
				},
			],
			callback: async (action) => {
				const group = deckToGroup(action.options.deck)
				await instance.sendControlCommand({ group, key: 'stop', value: 1 })
			},
		},

		deck_cue: {
			name: 'Deck: Cue',
			description: 'Trigger cue point on a deck',
			options: [
				{
					type: 'dropdown',
					id: 'deck',
					label: 'Deck',
					choices: deckChoices(),
					default: '1',
				},
			],
			callback: async (action) => {
				const group = deckToGroup(action.options.deck)
				await instance.sendControlCommand({ group, key: 'cue_default', value: 1 })
			},
		},

		deck_seek: {
			name: 'Deck: Seek',
			description: 'Seek to a position in the track (0.0 - 1.0)',
			options: [
				{
					type: 'dropdown',
					id: 'deck',
					label: 'Deck',
					choices: deckChoices(),
					default: '1',
				},
				{
					type: 'number',
					id: 'position',
					label: 'Position (0.0 - 1.0)',
					default: 0,
					min: 0,
					max: 1,
					step: 0.01,
				},
			],
			callback: async (action) => {
				await instance.sendControlCommand({
					command: 'seek',
					deck: parseInt(action.options.deck, 10),
					position: parseFloat(action.options.position),
				})
			},
		},

		// ==================== DECK SYNC & KEYLOCK ====================

		deck_sync_toggle: {
			name: 'Deck: Toggle Sync',
			description: 'Toggle sync mode on a deck',
			options: [
				{
					type: 'dropdown',
					id: 'deck',
					label: 'Deck',
					choices: deckChoices(),
					default: '1',
				},
			],
			callback: async (action) => {
				const group = deckToGroup(action.options.deck)
				const currentState = instance.getDeckState(action.options.deck)
				const newValue = currentState?.sync ? 0 : 1
				await instance.sendControlCommand({ group, key: 'sync_enabled', value: newValue })
			},
		},

		deck_sync_set: {
			name: 'Deck: Set Sync',
			description: 'Enable or disable sync on a deck',
			options: [
				{
					type: 'dropdown',
					id: 'deck',
					label: 'Deck',
					choices: deckChoices(),
					default: '1',
				},
				{
					type: 'dropdown',
					id: 'state',
					label: 'State',
					choices: [
						{ id: '1', label: 'Enable' },
						{ id: '0', label: 'Disable' },
					],
					default: '1',
				},
			],
			callback: async (action) => {
				const group = deckToGroup(action.options.deck)
				await instance.sendControlCommand({ group, key: 'sync_enabled', value: parseInt(action.options.state, 10) })
			},
		},

		deck_keylock_toggle: {
			name: 'Deck: Toggle Keylock',
			description: 'Toggle keylock (pitch lock) on a deck',
			options: [
				{
					type: 'dropdown',
					id: 'deck',
					label: 'Deck',
					choices: deckChoices(),
					default: '1',
				},
			],
			callback: async (action) => {
				const group = deckToGroup(action.options.deck)
				const currentState = instance.getDeckState(action.options.deck)
				const newValue = currentState?.keylock ? 0 : 1
				await instance.sendControlCommand({ group, key: 'keylock', value: newValue })
			},
		},

		deck_keylock_set: {
			name: 'Deck: Set Keylock',
			description: 'Enable or disable keylock on a deck',
			options: [
				{
					type: 'dropdown',
					id: 'deck',
					label: 'Deck',
					choices: deckChoices(),
					default: '1',
				},
				{
					type: 'dropdown',
					id: 'state',
					label: 'State',
					choices: [
						{ id: '1', label: 'Enable' },
						{ id: '0', label: 'Disable' },
					],
					default: '1',
				},
			],
			callback: async (action) => {
				const group = deckToGroup(action.options.deck)
				await instance.sendControlCommand({ group, key: 'keylock', value: parseInt(action.options.state, 10) })
			},
		},

		// ==================== DECK LOOP CONTROLS ====================

		deck_loop_toggle: {
			name: 'Deck: Toggle Loop',
			description: 'Toggle loop on/off',
			options: [
				{
					type: 'dropdown',
					id: 'deck',
					label: 'Deck',
					choices: deckChoices(),
					default: '1',
				},
			],
			callback: async (action) => {
				const group = deckToGroup(action.options.deck)
				await instance.sendControlCommand({ group, key: 'reloop_toggle', value: 1 })
			},
		},

		deck_beatloop: {
			name: 'Deck: Beatloop',
			description: 'Set a beatloop of specified size',
			options: [
				{
					type: 'dropdown',
					id: 'deck',
					label: 'Deck',
					choices: deckChoices(),
					default: '1',
				},
				{
					type: 'dropdown',
					id: 'size',
					label: 'Loop Size (beats)',
					choices: [
						{ id: '0.125', label: '1/8 Beat' },
						{ id: '0.25', label: '1/4 Beat' },
						{ id: '0.5', label: '1/2 Beat' },
						{ id: '1', label: '1 Beat' },
						{ id: '2', label: '2 Beats' },
						{ id: '4', label: '4 Beats' },
						{ id: '8', label: '8 Beats' },
						{ id: '16', label: '16 Beats' },
						{ id: '32', label: '32 Beats' },
					],
					default: '4',
				},
			],
			callback: async (action) => {
				const group = deckToGroup(action.options.deck)
				await instance.sendControlCommand({ group, key: `beatloop_${action.options.size}_toggle`, value: 1 })
			},
		},

		// ==================== MIXER CONTROLS ====================

		deck_volume: {
			name: 'Deck: Set Volume',
			description: 'Set the channel volume fader (0.0 - 1.0)',
			options: [
				{
					type: 'dropdown',
					id: 'deck',
					label: 'Deck',
					choices: deckChoices(),
					default: '1',
				},
				{
					type: 'number',
					id: 'volume',
					label: 'Volume (0.0 - 1.0)',
					default: 1,
					min: 0,
					max: 1,
					step: 0.01,
				},
			],
			callback: async (action) => {
				const group = deckToGroup(action.options.deck)
				await instance.sendControlCommand({ group, key: 'volume', value: parseFloat(action.options.volume) })
			},
		},

		deck_gain: {
			name: 'Deck: Set Gain',
			description: 'Set the channel gain/trim',
			options: [
				{
					type: 'dropdown',
					id: 'deck',
					label: 'Deck',
					choices: deckChoices(),
					default: '1',
				},
				{
					type: 'number',
					id: 'gain',
					label: 'Gain (0.0 - 4.0)',
					default: 1,
					min: 0,
					max: 4,
					step: 0.1,
				},
			],
			callback: async (action) => {
				await instance.sendControlCommand({
					command: 'gain',
					deck: parseInt(action.options.deck, 10),
					value: parseFloat(action.options.gain),
				})
			},
		},

		master_gain: {
			name: 'Master: Set Gain',
			description: 'Set the master output gain',
			options: [
				{
					type: 'number',
					id: 'gain',
					label: 'Gain (0.0 - 4.0)',
					default: 1,
					min: 0,
					max: 4,
					step: 0.1,
				},
			],
			callback: async (action) => {
				await instance.sendControlCommand({ group: '[Master]', key: 'gain', value: parseFloat(action.options.gain) })
			},
		},

		crossfader: {
			name: 'Mixer: Set Crossfader',
			description: 'Set crossfader position (-1.0 to 1.0)',
			options: [
				{
					type: 'number',
					id: 'position',
					label: 'Position (-1.0 to 1.0)',
					default: 0,
					min: -1,
					max: 1,
					step: 0.1,
				},
			],
			callback: async (action) => {
				await instance.sendControlCommand({ group: '[Master]', key: 'crossfader', value: parseFloat(action.options.position) })
			},
		},

		// ==================== HOTCUE CONTROLS ====================

		deck_hotcue: {
			name: 'Deck: Trigger Hotcue',
			description: 'Activate a hotcue on a deck',
			options: [
				{
					type: 'dropdown',
					id: 'deck',
					label: 'Deck',
					choices: deckChoices(),
					default: '1',
				},
				{
					type: 'dropdown',
					id: 'hotcue',
					label: 'Hotcue',
					choices: [
						{ id: '1', label: 'Hotcue 1' },
						{ id: '2', label: 'Hotcue 2' },
						{ id: '3', label: 'Hotcue 3' },
						{ id: '4', label: 'Hotcue 4' },
						{ id: '5', label: 'Hotcue 5' },
						{ id: '6', label: 'Hotcue 6' },
						{ id: '7', label: 'Hotcue 7' },
						{ id: '8', label: 'Hotcue 8' },
					],
					default: '1',
				},
			],
			callback: async (action) => {
				const group = deckToGroup(action.options.deck)
				await instance.sendControlCommand({ group, key: `hotcue_${action.options.hotcue}_activate`, value: 1 })
			},
		},

		deck_hotcue_set: {
			name: 'Deck: Set Hotcue',
			description: 'Set a hotcue at current position',
			options: [
				{
					type: 'dropdown',
					id: 'deck',
					label: 'Deck',
					choices: deckChoices(),
					default: '1',
				},
				{
					type: 'dropdown',
					id: 'hotcue',
					label: 'Hotcue',
					choices: [
						{ id: '1', label: 'Hotcue 1' },
						{ id: '2', label: 'Hotcue 2' },
						{ id: '3', label: 'Hotcue 3' },
						{ id: '4', label: 'Hotcue 4' },
						{ id: '5', label: 'Hotcue 5' },
						{ id: '6', label: 'Hotcue 6' },
						{ id: '7', label: 'Hotcue 7' },
						{ id: '8', label: 'Hotcue 8' },
					],
					default: '1',
				},
			],
			callback: async (action) => {
				const group = deckToGroup(action.options.deck)
				await instance.sendControlCommand({ group, key: `hotcue_${action.options.hotcue}_set`, value: 1 })
			},
		},

		deck_hotcue_clear: {
			name: 'Deck: Clear Hotcue',
			description: 'Clear a hotcue',
			options: [
				{
					type: 'dropdown',
					id: 'deck',
					label: 'Deck',
					choices: deckChoices(),
					default: '1',
				},
				{
					type: 'dropdown',
					id: 'hotcue',
					label: 'Hotcue',
					choices: [
						{ id: '1', label: 'Hotcue 1' },
						{ id: '2', label: 'Hotcue 2' },
						{ id: '3', label: 'Hotcue 3' },
						{ id: '4', label: 'Hotcue 4' },
						{ id: '5', label: 'Hotcue 5' },
						{ id: '6', label: 'Hotcue 6' },
						{ id: '7', label: 'Hotcue 7' },
						{ id: '8', label: 'Hotcue 8' },
					],
					default: '1',
				},
			],
			callback: async (action) => {
				const group = deckToGroup(action.options.deck)
				await instance.sendControlCommand({ group, key: `hotcue_${action.options.hotcue}_clear`, value: 1 })
			},
		},

		// ==================== AUTODJ CONTROLS ====================

		autodj_enable: {
			name: 'AutoDJ: Enable',
			description: 'Enable AutoDJ mode',
			options: [],
			callback: async () => {
				await instance.sendAutoDjAction({ action: 'enable' })
			},
		},

		autodj_disable: {
			name: 'AutoDJ: Disable',
			description: 'Disable AutoDJ mode',
			options: [],
			callback: async () => {
				await instance.sendAutoDjAction({ action: 'disable' })
			},
		},

		autodj_toggle: {
			name: 'AutoDJ: Toggle',
			description: 'Toggle AutoDJ mode on/off',
			options: [],
			callback: async () => {
				const isEnabled = instance.state.autodj?.enabled
				await instance.sendAutoDjAction({ action: isEnabled ? 'disable' : 'enable' })
			},
		},

		autodj_skip: {
			name: 'AutoDJ: Skip Track',
			description: 'Skip the next track in the AutoDJ queue',
			options: [],
			callback: async () => {
				await instance.sendAutoDjAction({ action: 'skip' })
			},
		},

		autodj_fade: {
			name: 'AutoDJ: Fade Now',
			description: 'Fade to the next track immediately',
			options: [],
			callback: async () => {
				await instance.sendAutoDjAction({ action: 'fade' })
			},
		},

		autodj_shuffle: {
			name: 'AutoDJ: Shuffle Queue',
			description: 'Shuffle the AutoDJ queue',
			options: [],
			callback: async () => {
				await instance.sendAutoDjAction({ action: 'shuffle' })
			},
		},

		autodj_add_random: {
			name: 'AutoDJ: Add Random Track',
			description: 'Add a random track to the AutoDJ queue',
			options: [],
			callback: async () => {
				await instance.sendAutoDjAction({ action: 'add_random' })
			},
		},

		autodj_clear: {
			name: 'AutoDJ: Clear Queue',
			description: 'Clear the entire AutoDJ queue',
			options: [],
			callback: async () => {
				await instance.sendAutoDjAction({ action: 'clear' })
			},
		},

		// ==================== PLAYLIST TO AUTODJ ====================

		playlist_to_autodj: {
			name: 'Playlist: Send to AutoDJ',
			description: 'Load a playlist into the AutoDJ queue',
			options: [
				{
					type: 'number',
					id: 'playlist_id',
					label: 'Playlist ID',
					default: 1,
					min: 1,
				},
				{
					type: 'dropdown',
					id: 'position',
					label: 'Queue Position',
					choices: playlistPositionChoices(),
					default: 'bottom',
				},
			],
			callback: async (action) => {
				await instance.sendPlaylistAction({
					action: 'send_to_autodj',
					playlist_id: parseInt(action.options.playlist_id, 10),
					position: action.options.position,
				})
			},
		},

		// ==================== GENERIC CONTROL ====================

		custom_control: {
			name: 'Custom: Send Control',
			description: 'Send a custom control command to Mixxx',
			options: [
				{
					type: 'dropdown',
					id: 'group',
					label: 'Group',
					choices: allGroupChoices(),
					default: '[Channel1]',
				},
				{
					type: 'textinput',
					id: 'key',
					label: 'Control Key',
					default: 'play',
					tooltip: 'Mixxx control key (e.g., play, volume, rate)',
				},
				{
					type: 'number',
					id: 'value',
					label: 'Value',
					default: 1,
					min: -10,
					max: 10,
					step: 0.01,
				},
			],
			callback: async (action) => {
				await instance.sendControlCommand({
					group: action.options.group,
					key: action.options.key,
					value: parseFloat(action.options.value),
				})
			},
		},

		// ==================== EQ CONTROLS ====================

		deck_eq_low: {
			name: 'Deck: Set EQ Low',
			description: 'Set the low EQ for a deck (0.0 - 4.0)',
			options: [
				{
					type: 'dropdown',
					id: 'deck',
					label: 'Deck',
					choices: deckChoices(),
					default: '1',
				},
				{
					type: 'number',
					id: 'value',
					label: 'Value (0.0 - 4.0)',
					default: 1,
					min: 0,
					max: 4,
					step: 0.1,
				},
			],
			callback: async (action) => {
				const group = `[EqualizerRack1_${deckToGroup(action.options.deck)}_Effect1]`
				await instance.sendControlCommand({ group, key: 'parameter1', value: parseFloat(action.options.value) })
			},
		},

		deck_eq_mid: {
			name: 'Deck: Set EQ Mid',
			description: 'Set the mid EQ for a deck (0.0 - 4.0)',
			options: [
				{
					type: 'dropdown',
					id: 'deck',
					label: 'Deck',
					choices: deckChoices(),
					default: '1',
				},
				{
					type: 'number',
					id: 'value',
					label: 'Value (0.0 - 4.0)',
					default: 1,
					min: 0,
					max: 4,
					step: 0.1,
				},
			],
			callback: async (action) => {
				const group = `[EqualizerRack1_${deckToGroup(action.options.deck)}_Effect1]`
				await instance.sendControlCommand({ group, key: 'parameter2', value: parseFloat(action.options.value) })
			},
		},

		deck_eq_high: {
			name: 'Deck: Set EQ High',
			description: 'Set the high EQ for a deck (0.0 - 4.0)',
			options: [
				{
					type: 'dropdown',
					id: 'deck',
					label: 'Deck',
					choices: deckChoices(),
					default: '1',
				},
				{
					type: 'number',
					id: 'value',
					label: 'Value (0.0 - 4.0)',
					default: 1,
					min: 0,
					max: 4,
					step: 0.1,
				},
			],
			callback: async (action) => {
				const group = `[EqualizerRack1_${deckToGroup(action.options.deck)}_Effect1]`
				await instance.sendControlCommand({ group, key: 'parameter3', value: parseFloat(action.options.value) })
			},
		},

		deck_eq_kill_low: {
			name: 'Deck: Kill Low EQ',
			description: 'Toggle low EQ kill for a deck',
			options: [
				{
					type: 'dropdown',
					id: 'deck',
					label: 'Deck',
					choices: deckChoices(),
					default: '1',
				},
			],
			callback: async (action) => {
				const group = `[EqualizerRack1_${deckToGroup(action.options.deck)}_Effect1]`
				await instance.sendControlCommand({ group, key: 'button_parameter1', value: 1 })
			},
		},

		deck_eq_kill_mid: {
			name: 'Deck: Kill Mid EQ',
			description: 'Toggle mid EQ kill for a deck',
			options: [
				{
					type: 'dropdown',
					id: 'deck',
					label: 'Deck',
					choices: deckChoices(),
					default: '1',
				},
			],
			callback: async (action) => {
				const group = `[EqualizerRack1_${deckToGroup(action.options.deck)}_Effect1]`
				await instance.sendControlCommand({ group, key: 'button_parameter2', value: 1 })
			},
		},

		deck_eq_kill_high: {
			name: 'Deck: Kill High EQ',
			description: 'Toggle high EQ kill for a deck',
			options: [
				{
					type: 'dropdown',
					id: 'deck',
					label: 'Deck',
					choices: deckChoices(),
					default: '1',
				},
			],
			callback: async (action) => {
				const group = `[EqualizerRack1_${deckToGroup(action.options.deck)}_Effect1]`
				await instance.sendControlCommand({ group, key: 'button_parameter3', value: 1 })
			},
		},

		// ==================== PFL (HEADPHONE CUE) CONTROLS ====================

		deck_pfl_toggle: {
			name: 'Deck: Toggle PFL (Headphone Cue)',
			description: 'Toggle headphone cue/PFL for a deck',
			options: [
				{
					type: 'dropdown',
					id: 'deck',
					label: 'Deck',
					choices: deckChoices(),
					default: '1',
				},
			],
			callback: async (action) => {
				const group = deckToGroup(action.options.deck)
				await instance.sendControlCommand({ group, key: 'pfl', value: 1 })
			},
		},

		deck_pfl_set: {
			name: 'Deck: Set PFL (Headphone Cue)',
			description: 'Enable or disable headphone cue for a deck',
			options: [
				{
					type: 'dropdown',
					id: 'deck',
					label: 'Deck',
					choices: deckChoices(),
					default: '1',
				},
				{
					type: 'dropdown',
					id: 'state',
					label: 'State',
					choices: [
						{ id: '1', label: 'Enable' },
						{ id: '0', label: 'Disable' },
					],
					default: '1',
				},
			],
			callback: async (action) => {
				const group = deckToGroup(action.options.deck)
				await instance.sendControlCommand({ group, key: 'pfl', value: parseInt(action.options.state, 10) })
			},
		},

		// ==================== RATE/PITCH CONTROLS ====================

		deck_rate: {
			name: 'Deck: Set Rate/Pitch',
			description: 'Set the playback rate/pitch (-1.0 to 1.0)',
			options: [
				{
					type: 'dropdown',
					id: 'deck',
					label: 'Deck',
					choices: deckChoices(),
					default: '1',
				},
				{
					type: 'number',
					id: 'rate',
					label: 'Rate (-1.0 to 1.0)',
					default: 0,
					min: -1,
					max: 1,
					step: 0.01,
				},
			],
			callback: async (action) => {
				const group = deckToGroup(action.options.deck)
				await instance.sendControlCommand({ group, key: 'rate', value: parseFloat(action.options.rate) })
			},
		},

		deck_rate_reset: {
			name: 'Deck: Reset Rate',
			description: 'Reset playback rate to normal speed',
			options: [
				{
					type: 'dropdown',
					id: 'deck',
					label: 'Deck',
					choices: deckChoices(),
					default: '1',
				},
			],
			callback: async (action) => {
				const group = deckToGroup(action.options.deck)
				await instance.sendControlCommand({ group, key: 'rate', value: 0 })
			},
		},

		deck_rate_nudge_up: {
			name: 'Deck: Nudge Rate Up',
			description: 'Temporarily increase playback rate',
			options: [
				{
					type: 'dropdown',
					id: 'deck',
					label: 'Deck',
					choices: deckChoices(),
					default: '1',
				},
			],
			callback: async (action) => {
				const group = deckToGroup(action.options.deck)
				await instance.sendControlCommand({ group, key: 'rate_temp_up', value: 1 })
			},
		},

		deck_rate_nudge_down: {
			name: 'Deck: Nudge Rate Down',
			description: 'Temporarily decrease playback rate',
			options: [
				{
					type: 'dropdown',
					id: 'deck',
					label: 'Deck',
					choices: deckChoices(),
					default: '1',
				},
			],
			callback: async (action) => {
				const group = deckToGroup(action.options.deck)
				await instance.sendControlCommand({ group, key: 'rate_temp_down', value: 1 })
			},
		},

		// ==================== HEADPHONE MIX CONTROLS ====================

		headphone_mix: {
			name: 'Headphone: Set Mix',
			description: 'Set headphone cue/main mix (0.0 = cue only, 1.0 = main only)',
			options: [
				{
					type: 'number',
					id: 'mix',
					label: 'Mix (0.0 - 1.0)',
					default: 0.5,
					min: 0,
					max: 1,
					step: 0.1,
				},
			],
			callback: async (action) => {
				await instance.sendControlCommand({ group: '[Master]', key: 'headMix', value: parseFloat(action.options.mix) })
			},
		},

		headphone_gain: {
			name: 'Headphone: Set Gain',
			description: 'Set headphone output gain',
			options: [
				{
					type: 'number',
					id: 'gain',
					label: 'Gain (0.0 - 4.0)',
					default: 1,
					min: 0,
					max: 4,
					step: 0.1,
				},
			],
			callback: async (action) => {
				await instance.sendControlCommand({ group: '[Master]', key: 'headGain', value: parseFloat(action.options.gain) })
			},
		},

		// ==================== TRANSPORT CONTROLS ====================

		deck_beatjump_forward: {
			name: 'Deck: Beatjump Forward',
			description: 'Jump forward by specified number of beats',
			options: [
				{
					type: 'dropdown',
					id: 'deck',
					label: 'Deck',
					choices: deckChoices(),
					default: '1',
				},
				{
					type: 'dropdown',
					id: 'beats',
					label: 'Beats',
					choices: [
						{ id: '1', label: '1 Beat' },
						{ id: '2', label: '2 Beats' },
						{ id: '4', label: '4 Beats' },
						{ id: '8', label: '8 Beats' },
						{ id: '16', label: '16 Beats' },
						{ id: '32', label: '32 Beats' },
					],
					default: '4',
				},
			],
			callback: async (action) => {
				const group = deckToGroup(action.options.deck)
				await instance.sendControlCommand({ group, key: `beatjump_${action.options.beats}_forward`, value: 1 })
			},
		},

		deck_beatjump_backward: {
			name: 'Deck: Beatjump Backward',
			description: 'Jump backward by specified number of beats',
			options: [
				{
					type: 'dropdown',
					id: 'deck',
					label: 'Deck',
					choices: deckChoices(),
					default: '1',
				},
				{
					type: 'dropdown',
					id: 'beats',
					label: 'Beats',
					choices: [
						{ id: '1', label: '1 Beat' },
						{ id: '2', label: '2 Beats' },
						{ id: '4', label: '4 Beats' },
						{ id: '8', label: '8 Beats' },
						{ id: '16', label: '16 Beats' },
						{ id: '32', label: '32 Beats' },
					],
					default: '4',
				},
			],
			callback: async (action) => {
				const group = deckToGroup(action.options.deck)
				await instance.sendControlCommand({ group, key: `beatjump_${action.options.beats}_backward`, value: 1 })
			},
		},

		// ==================== QUICK EFFECT ====================

		deck_quick_effect: {
			name: 'Deck: Set Quick Effect',
			description: 'Set quick effect super knob (0.0 - 1.0)',
			options: [
				{
					type: 'dropdown',
					id: 'deck',
					label: 'Deck',
					choices: deckChoices(),
					default: '1',
				},
				{
					type: 'number',
					id: 'value',
					label: 'Value (0.0 - 1.0)',
					default: 0.5,
					min: 0,
					max: 1,
					step: 0.05,
				},
			],
			callback: async (action) => {
				const group = `[QuickEffectRack1_${deckToGroup(action.options.deck)}]`
				await instance.sendControlCommand({ group, key: 'super1', value: parseFloat(action.options.value) })
			},
		},

		deck_quick_effect_toggle: {
			name: 'Deck: Toggle Quick Effect',
			description: 'Toggle quick effect on/off',
			options: [
				{
					type: 'dropdown',
					id: 'deck',
					label: 'Deck',
					choices: deckChoices(),
					default: '1',
				},
			],
			callback: async (action) => {
				const group = `[QuickEffectRack1_${deckToGroup(action.options.deck)}]`
				await instance.sendControlCommand({ group, key: 'enabled', value: 1 })
			},
		},

		// ==================== UTILITY ====================

		refresh_status: {
			name: 'Utility: Refresh Status',
			description: 'Force an immediate status refresh from Mixxx',
			options: [],
			callback: async () => {
				await instance.refreshStatus()
			},
		},

		refresh_playlists: {
			name: 'Utility: Refresh Playlists',
			description: 'Refresh the list of playlists from Mixxx',
			options: [],
			callback: async () => {
				await instance.refreshPlaylists()
			},
		},
	}
}

module.exports = {
	getActions,
}
