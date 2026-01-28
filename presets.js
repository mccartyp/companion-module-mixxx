/**
 * Preset definitions for Mixxx Companion module
 *
 * Provides pre-built button templates including:
 * - Deck playback controls (play, pause, toggle, cue)
 * - Deck feature controls (sync, keylock, loop)
 * - AutoDJ controls
 * - Status displays
 * - Connection status
 */

const { combineRgb } = require('@companion-module/base')

// Color definitions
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
}

/**
 * Get preset definitions for the module
 * @param {Object} instance - Module instance reference
 * @returns {Object} Preset definitions object
 */
function getPresets(instance) {
	const presets = {}

	// ==================== DECK PRESETS (for each deck 1-4) ====================

	for (let deck = 1; deck <= 4; deck++) {
		const deckStr = deck.toString()

		// Play button
		presets[`deck${deck}_play`] = {
			type: 'button',
			category: `Deck ${deck}`,
			name: `Play Deck ${deck}`,
			style: {
				text: `PLAY\\n$(mixxx:deck${deck}_title)`,
				size: '14',
				color: COLORS.WHITE,
				bgcolor: COLORS.DARK_GRAY,
			},
			steps: [
				{
					down: [
						{
							actionId: 'deck_play',
							options: { deck: deckStr },
						},
					],
					up: [],
				},
			],
			feedbacks: [
				{
					feedbackId: 'deck_playing',
					options: { deck: deckStr },
					style: {
						bgcolor: COLORS.GREEN,
						color: COLORS.BLACK,
					},
				},
			],
		}

		// Pause button
		presets[`deck${deck}_pause`] = {
			type: 'button',
			category: `Deck ${deck}`,
			name: `Pause Deck ${deck}`,
			style: {
				text: 'PAUSE',
				size: '18',
				color: COLORS.WHITE,
				bgcolor: COLORS.DARK_GRAY,
			},
			steps: [
				{
					down: [
						{
							actionId: 'deck_pause',
							options: { deck: deckStr },
						},
					],
					up: [],
				},
			],
			feedbacks: [
				{
					feedbackId: 'deck_paused',
					options: { deck: deckStr },
					style: {
						bgcolor: COLORS.ORANGE,
						color: COLORS.BLACK,
					},
				},
			],
		}

		// Toggle Play/Pause button
		presets[`deck${deck}_toggle`] = {
			type: 'button',
			category: `Deck ${deck}`,
			name: `Toggle Deck ${deck}`,
			style: {
				text: `DECK ${deck}\\n$(mixxx:deck${deck}_position_formatted)`,
				size: '14',
				color: COLORS.WHITE,
				bgcolor: COLORS.DARK_GRAY,
			},
			steps: [
				{
					down: [
						{
							actionId: 'deck_toggle',
							options: { deck: deckStr },
						},
					],
					up: [],
				},
			],
			feedbacks: [
				{
					feedbackId: 'deck_play_state',
					options: {
						deck: deckStr,
						color_playing: COLORS.GREEN,
						color_paused: COLORS.ORANGE,
						color_stopped: COLORS.DARK_GRAY,
					},
				},
			],
		}

		// Cue button
		presets[`deck${deck}_cue`] = {
			type: 'button',
			category: `Deck ${deck}`,
			name: `Cue Deck ${deck}`,
			style: {
				text: 'CUE',
				size: '18',
				color: COLORS.WHITE,
				bgcolor: COLORS.BLUE,
			},
			steps: [
				{
					down: [
						{
							actionId: 'deck_cue',
							options: { deck: deckStr },
						},
					],
					up: [],
				},
			],
			feedbacks: [],
		}

		// Stop button
		presets[`deck${deck}_stop`] = {
			type: 'button',
			category: `Deck ${deck}`,
			name: `Stop Deck ${deck}`,
			style: {
				text: 'STOP',
				size: '18',
				color: COLORS.WHITE,
				bgcolor: COLORS.RED,
			},
			steps: [
				{
					down: [
						{
							actionId: 'deck_stop',
							options: { deck: deckStr },
						},
					],
					up: [],
				},
			],
			feedbacks: [],
		}

		// Sync button
		presets[`deck${deck}_sync`] = {
			type: 'button',
			category: `Deck ${deck}`,
			name: `Sync Deck ${deck}`,
			style: {
				text: 'SYNC',
				size: '18',
				color: COLORS.WHITE,
				bgcolor: COLORS.DARK_GRAY,
			},
			steps: [
				{
					down: [
						{
							actionId: 'deck_sync_toggle',
							options: { deck: deckStr },
						},
					],
					up: [],
				},
			],
			feedbacks: [
				{
					feedbackId: 'deck_sync_enabled',
					options: { deck: deckStr },
					style: {
						bgcolor: COLORS.PURPLE,
						color: COLORS.WHITE,
					},
				},
			],
		}

		// Keylock button
		presets[`deck${deck}_keylock`] = {
			type: 'button',
			category: `Deck ${deck}`,
			name: `Keylock Deck ${deck}`,
			style: {
				text: 'KEY\\nLOCK',
				size: '14',
				color: COLORS.WHITE,
				bgcolor: COLORS.DARK_GRAY,
			},
			steps: [
				{
					down: [
						{
							actionId: 'deck_keylock_toggle',
							options: { deck: deckStr },
						},
					],
					up: [],
				},
			],
			feedbacks: [
				{
					feedbackId: 'deck_keylock_enabled',
					options: { deck: deckStr },
					style: {
						bgcolor: COLORS.YELLOW,
						color: COLORS.BLACK,
					},
				},
			],
		}

		// Loop toggle button
		presets[`deck${deck}_loop`] = {
			type: 'button',
			category: `Deck ${deck}`,
			name: `Loop Deck ${deck}`,
			style: {
				text: 'LOOP',
				size: '18',
				color: COLORS.WHITE,
				bgcolor: COLORS.DARK_GRAY,
			},
			steps: [
				{
					down: [
						{
							actionId: 'deck_loop_toggle',
							options: { deck: deckStr },
						},
					],
					up: [],
				},
			],
			feedbacks: [
				{
					feedbackId: 'deck_loop_enabled',
					options: { deck: deckStr },
					style: {
						bgcolor: COLORS.ORANGE,
						color: COLORS.BLACK,
					},
				},
			],
		}

		// PFL (Headphone Cue) button
		presets[`deck${deck}_pfl`] = {
			type: 'button',
			category: `Deck ${deck}`,
			name: `PFL Deck ${deck}`,
			style: {
				text: 'PFL',
				size: '18',
				color: COLORS.WHITE,
				bgcolor: COLORS.DARK_GRAY,
			},
			steps: [
				{
					down: [
						{
							actionId: 'deck_pfl_toggle',
							options: { deck: deckStr },
						},
					],
					up: [],
				},
			],
			feedbacks: [
				{
					feedbackId: 'deck_pfl_enabled',
					options: { deck: deckStr },
					style: {
						bgcolor: COLORS.BLUE,
						color: COLORS.WHITE,
					},
				},
			],
		}

		// Status display (track info)
		presets[`deck${deck}_status`] = {
			type: 'button',
			category: `Deck ${deck}`,
			name: `Deck ${deck} Status`,
			style: {
				text: `D${deck}: $(mixxx:deck${deck}_title)\\n$(mixxx:deck${deck}_artist)\\n$(mixxx:deck${deck}_position_formatted) / $(mixxx:deck${deck}_duration_formatted)`,
				size: '7',
				color: COLORS.WHITE,
				bgcolor: COLORS.DARK_GRAY,
			},
			steps: [],
			feedbacks: [
				{
					feedbackId: 'deck_play_state',
					options: {
						deck: deckStr,
						color_playing: combineRgb(0, 80, 0),
						color_paused: combineRgb(80, 50, 0),
						color_stopped: COLORS.DARK_GRAY,
					},
				},
			],
		}

		// BPM display
		presets[`deck${deck}_bpm`] = {
			type: 'button',
			category: `Deck ${deck}`,
			name: `Deck ${deck} BPM`,
			style: {
				text: `D${deck} BPM\\n$(mixxx:deck${deck}_bpm)`,
				size: '14',
				color: COLORS.WHITE,
				bgcolor: COLORS.DARK_GRAY,
			},
			steps: [],
			feedbacks: [
				{
					feedbackId: 'deck_track_loaded',
					options: { deck: deckStr },
					style: {
						bgcolor: combineRgb(0, 50, 80),
					},
				},
			],
		}

		// Hotcue buttons (1-4)
		for (let hotcue = 1; hotcue <= 4; hotcue++) {
			presets[`deck${deck}_hotcue${hotcue}`] = {
				type: 'button',
				category: `Deck ${deck}`,
				name: `Deck ${deck} Hotcue ${hotcue}`,
				style: {
					text: `HC${hotcue}`,
					size: '18',
					color: COLORS.WHITE,
					bgcolor: combineRgb(80, 0, 80),
				},
				steps: [
					{
						down: [
							{
								actionId: 'deck_hotcue',
								options: { deck: deckStr, hotcue: hotcue.toString() },
							},
						],
						up: [],
					},
				],
				feedbacks: [],
			}
		}

		// Beatloop buttons
		const loopSizes = ['1', '2', '4', '8']
		for (const size of loopSizes) {
			presets[`deck${deck}_loop${size}`] = {
				type: 'button',
				category: `Deck ${deck}`,
				name: `Deck ${deck} ${size} Beat Loop`,
				style: {
					text: `${size}\\nBEAT`,
					size: '14',
					color: COLORS.WHITE,
					bgcolor: combineRgb(80, 40, 0),
				},
				steps: [
					{
						down: [
							{
								actionId: 'deck_beatloop',
								options: { deck: deckStr, size: size },
							},
						],
						up: [],
					},
				],
				feedbacks: [],
			}
		}
	}

	// ==================== AUTODJ PRESETS ====================

	presets['autodj_enable'] = {
		type: 'button',
		category: 'AutoDJ',
		name: 'Enable AutoDJ',
		style: {
			text: 'AutoDJ\\nON',
			size: '14',
			color: COLORS.WHITE,
			bgcolor: COLORS.DARK_GRAY,
		},
		steps: [
			{
				down: [
					{
						actionId: 'autodj_enable',
						options: {},
					},
				],
				up: [],
			},
		],
		feedbacks: [
			{
				feedbackId: 'autodj_enabled',
				options: {},
				style: {
					bgcolor: COLORS.GREEN,
					color: COLORS.BLACK,
				},
			},
		],
	}

	presets['autodj_disable'] = {
		type: 'button',
		category: 'AutoDJ',
		name: 'Disable AutoDJ',
		style: {
			text: 'AutoDJ\\nOFF',
			size: '14',
			color: COLORS.WHITE,
			bgcolor: COLORS.DARK_GRAY,
		},
		steps: [
			{
				down: [
					{
						actionId: 'autodj_disable',
						options: {},
					},
				],
				up: [],
			},
		],
		feedbacks: [
			{
				feedbackId: 'autodj_disabled',
				options: {},
				style: {
					bgcolor: COLORS.RED,
					color: COLORS.WHITE,
				},
			},
		],
	}

	presets['autodj_toggle'] = {
		type: 'button',
		category: 'AutoDJ',
		name: 'Toggle AutoDJ',
		style: {
			text: 'AutoDJ\\n$(mixxx:autodj_enabled)',
			size: '14',
			color: COLORS.WHITE,
			bgcolor: COLORS.DARK_GRAY,
		},
		steps: [
			{
				down: [
					{
						actionId: 'autodj_toggle',
						options: {},
					},
				],
				up: [],
			},
		],
		feedbacks: [
			{
				feedbackId: 'autodj_state',
				options: {
					color_enabled: COLORS.GREEN,
					color_disabled: COLORS.DARK_GRAY,
				},
			},
		],
	}

	presets['autodj_skip'] = {
		type: 'button',
		category: 'AutoDJ',
		name: 'Skip Next Track',
		style: {
			text: 'SKIP\\nNEXT',
			size: '14',
			color: COLORS.WHITE,
			bgcolor: combineRgb(80, 80, 0),
		},
		steps: [
			{
				down: [
					{
						actionId: 'autodj_skip',
						options: {},
					},
				],
				up: [],
			},
		],
		feedbacks: [],
	}

	presets['autodj_fade'] = {
		type: 'button',
		category: 'AutoDJ',
		name: 'Fade Now',
		style: {
			text: 'FADE\\nNOW',
			size: '14',
			color: COLORS.WHITE,
			bgcolor: combineRgb(0, 80, 80),
		},
		steps: [
			{
				down: [
					{
						actionId: 'autodj_fade',
						options: {},
					},
				],
				up: [],
			},
		],
		feedbacks: [],
	}

	presets['autodj_shuffle'] = {
		type: 'button',
		category: 'AutoDJ',
		name: 'Shuffle Queue',
		style: {
			text: 'SHUFFLE\\nQUEUE',
			size: '14',
			color: COLORS.WHITE,
			bgcolor: combineRgb(80, 0, 80),
		},
		steps: [
			{
				down: [
					{
						actionId: 'autodj_shuffle',
						options: {},
					},
				],
				up: [],
			},
		],
		feedbacks: [],
	}

	presets['autodj_add_random'] = {
		type: 'button',
		category: 'AutoDJ',
		name: 'Add Random Track',
		style: {
			text: 'ADD\\nRANDOM',
			size: '14',
			color: COLORS.WHITE,
			bgcolor: combineRgb(0, 80, 0),
		},
		steps: [
			{
				down: [
					{
						actionId: 'autodj_add_random',
						options: {},
					},
				],
				up: [],
			},
		],
		feedbacks: [],
	}

	presets['autodj_clear'] = {
		type: 'button',
		category: 'AutoDJ',
		name: 'Clear Queue',
		style: {
			text: 'CLEAR\\nQUEUE',
			size: '14',
			color: COLORS.WHITE,
			bgcolor: COLORS.RED,
		},
		steps: [
			{
				down: [
					{
						actionId: 'autodj_clear',
						options: {},
					},
				],
				up: [],
			},
		],
		feedbacks: [],
	}

	presets['autodj_status'] = {
		type: 'button',
		category: 'AutoDJ',
		name: 'AutoDJ Status',
		style: {
			text: 'AutoDJ: $(mixxx:autodj_enabled)\\nQueue: $(mixxx:autodj_queue_size)\\nNext: $(mixxx:autodj_next_track)',
			size: '7',
			color: COLORS.WHITE,
			bgcolor: COLORS.DARK_GRAY,
		},
		steps: [],
		feedbacks: [
			{
				feedbackId: 'autodj_state',
				options: {
					color_enabled: combineRgb(0, 60, 0),
					color_disabled: COLORS.DARK_GRAY,
				},
			},
		],
	}

	// ==================== PLAYLIST TO AUTODJ PRESETS ====================

	presets['playlist_to_autodj_top'] = {
		type: 'button',
		category: 'Playlists',
		name: 'Playlist to AutoDJ (Top)',
		style: {
			text: 'Playlist\\nto TOP',
			size: '14',
			color: COLORS.WHITE,
			bgcolor: combineRgb(0, 60, 80),
		},
		steps: [
			{
				down: [
					{
						actionId: 'playlist_to_autodj',
						options: { playlist_id: 1, position: 'top' },
					},
				],
				up: [],
			},
		],
		feedbacks: [],
	}

	presets['playlist_to_autodj_bottom'] = {
		type: 'button',
		category: 'Playlists',
		name: 'Playlist to AutoDJ (Bottom)',
		style: {
			text: 'Playlist\\nto BOTTOM',
			size: '14',
			color: COLORS.WHITE,
			bgcolor: combineRgb(60, 60, 0),
		},
		steps: [
			{
				down: [
					{
						actionId: 'playlist_to_autodj',
						options: { playlist_id: 1, position: 'bottom' },
					},
				],
				up: [],
			},
		],
		feedbacks: [],
	}

	presets['playlist_to_autodj_replace'] = {
		type: 'button',
		category: 'Playlists',
		name: 'Playlist to AutoDJ (Replace)',
		style: {
			text: 'Playlist\\nREPLACE',
			size: '14',
			color: COLORS.WHITE,
			bgcolor: combineRgb(80, 40, 0),
		},
		steps: [
			{
				down: [
					{
						actionId: 'playlist_to_autodj',
						options: { playlist_id: 1, position: 'replace' },
					},
				],
				up: [],
			},
		],
		feedbacks: [],
	}

	// ==================== CONNECTION PRESETS ====================

	presets['connection_status'] = {
		type: 'button',
		category: 'Connection',
		name: 'Connection Status',
		style: {
			text: 'Mixxx\\n$(mixxx:connected)',
			size: '14',
			color: COLORS.WHITE,
			bgcolor: COLORS.DARK_GRAY,
		},
		steps: [
			{
				down: [
					{
						actionId: 'refresh_status',
						options: {},
					},
				],
				up: [],
			},
		],
		feedbacks: [
			{
				feedbackId: 'connection_state',
				options: {
					color_connected: COLORS.GREEN,
					color_disconnected: COLORS.RED,
				},
			},
		],
	}

	presets['refresh_status'] = {
		type: 'button',
		category: 'Connection',
		name: 'Refresh Status',
		style: {
			text: 'REFRESH\\nSTATUS',
			size: '14',
			color: COLORS.WHITE,
			bgcolor: combineRgb(60, 60, 60),
		},
		steps: [
			{
				down: [
					{
						actionId: 'refresh_status',
						options: {},
					},
				],
				up: [],
			},
		],
		feedbacks: [],
	}

	// ==================== MIXER PRESETS ====================

	presets['crossfader_left'] = {
		type: 'button',
		category: 'Mixer',
		name: 'Crossfader Left',
		style: {
			text: 'X-FADE\\nLEFT',
			size: '14',
			color: COLORS.WHITE,
			bgcolor: combineRgb(60, 0, 60),
		},
		steps: [
			{
				down: [
					{
						actionId: 'crossfader',
						options: { position: -1 },
					},
				],
				up: [],
			},
		],
		feedbacks: [],
	}

	presets['crossfader_center'] = {
		type: 'button',
		category: 'Mixer',
		name: 'Crossfader Center',
		style: {
			text: 'X-FADE\\nCENTER',
			size: '14',
			color: COLORS.WHITE,
			bgcolor: combineRgb(60, 60, 60),
		},
		steps: [
			{
				down: [
					{
						actionId: 'crossfader',
						options: { position: 0 },
					},
				],
				up: [],
			},
		],
		feedbacks: [],
	}

	presets['crossfader_right'] = {
		type: 'button',
		category: 'Mixer',
		name: 'Crossfader Right',
		style: {
			text: 'X-FADE\\nRIGHT',
			size: '14',
			color: COLORS.WHITE,
			bgcolor: combineRgb(0, 60, 60),
		},
		steps: [
			{
				down: [
					{
						actionId: 'crossfader',
						options: { position: 1 },
					},
				],
				up: [],
			},
		],
		feedbacks: [],
	}

	return presets
}

module.exports = {
	getPresets,
	COLORS,
}
