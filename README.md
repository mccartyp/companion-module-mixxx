# companion-module-mixxx

Bitfocus Companion module for controlling [Mixxx](https://mixxx.org/) DJ software via its REST API.

## Overview

This module provides comprehensive control and monitoring of Mixxx DJ software through Companion. It supports:

- **Deck Control**: Play, pause, stop, cue, seek, and hotcue controls for all 4 decks
- **Deck Features**: Sync, keylock, loop, PFL (headphone cue), and rate controls
- **Mixer Control**: Volume, gain, EQ (low/mid/high), crossfader, and headphone mix
- **AutoDJ**: Enable/disable, skip, fade, shuffle, and queue management
- **Playlists**: Load playlists to AutoDJ queue with positioning options
- **Status Feedback**: Real-time visual feedback for all deck and AutoDJ states
- **Track Information**: Display current track title, artist, BPM, position, and remaining time

## Requirements

- Mixxx with REST API enabled (requires Mixxx build with REST API support)
- Bitfocus Companion v3.0 or later

## Quick Start

1. **Enable Mixxx REST API**: In Mixxx, go to Preferences → REST API and enable the API server
2. **Configure Connection**: In Companion, add a new Mixxx connection and enter the host/port
3. **Optional Authentication**: If using bearer tokens, enable authentication and enter your token
4. **Add Buttons**: Use the presets or create custom buttons with the available actions

## Configuration Options

| Setting | Description | Default |
|---------|-------------|---------|
| Host | IP address or hostname of Mixxx | `127.0.0.1` |
| Protocol | HTTP or HTTPS | `http` |
| Port | API port number | `8989` (HTTP) / `8990` (HTTPS) |
| Use Bearer Token | Enable token authentication | `false` |
| Bearer Token | Authentication token from Mixxx | (empty) |
| Poll Interval | Status update frequency (ms) | `1000` |
| Request Timeout | API request timeout (ms) | `5000` |
| Verify SSL Certificate | Validate HTTPS certificates | `true` |

### Default Ports

- **HTTP**: 8989
- **HTTPS**: 8990

### Security Note

When using bearer tokens outside of localhost, HTTPS is strongly recommended to protect credentials in transit.

## Actions

### Deck Playback

| Action | Description |
|--------|-------------|
| Deck: Play | Start playback on a deck |
| Deck: Pause | Pause playback on a deck |
| Deck: Toggle Play/Pause | Toggle playback state |
| Deck: Stop | Stop and return to cue point |
| Deck: Cue | Trigger cue point |
| Deck: Seek | Seek to position (0.0 - 1.0) |

### Deck Features

| Action | Description |
|--------|-------------|
| Deck: Toggle Sync | Toggle sync mode |
| Deck: Set Sync | Enable or disable sync |
| Deck: Toggle Keylock | Toggle keylock/pitch lock |
| Deck: Set Keylock | Enable or disable keylock |
| Deck: Toggle Loop | Toggle loop on/off |
| Deck: Beatloop | Set a beatloop (1/8 to 32 beats) |
| Deck: Toggle PFL | Toggle headphone cue (PFL) |
| Deck: Set PFL | Enable or disable headphone cue |
| Deck: Set Rate | Set playback rate/pitch (-1.0 to 1.0) |
| Deck: Reset Rate | Reset rate to normal speed |
| Deck: Nudge Rate Up | Temporarily increase playback rate |
| Deck: Nudge Rate Down | Temporarily decrease playback rate |
| Deck: Beatjump Forward | Jump forward by beats (1-32) |
| Deck: Beatjump Backward | Jump backward by beats (1-32) |

### Hotcues

| Action | Description |
|--------|-------------|
| Deck: Trigger Hotcue | Jump to or set a hotcue (1-8) |
| Deck: Set Hotcue | Set hotcue at current position |
| Deck: Clear Hotcue | Clear a hotcue |

### Mixer

| Action | Description |
|--------|-------------|
| Deck: Set Volume | Set channel volume (0.0 - 1.0) |
| Deck: Set Gain | Set channel gain (0.0 - 4.0) |
| Deck: Set EQ Low | Set low EQ (0.0 - 4.0) |
| Deck: Set EQ Mid | Set mid EQ (0.0 - 4.0) |
| Deck: Set EQ High | Set high EQ (0.0 - 4.0) |
| Deck: Kill Low EQ | Toggle low EQ kill |
| Deck: Kill Mid EQ | Toggle mid EQ kill |
| Deck: Kill High EQ | Toggle high EQ kill |
| Master: Set Gain | Set master output gain |
| Mixer: Set Crossfader | Set crossfader position (-1.0 to 1.0) |
| Headphone: Set Mix | Set headphone cue/main mix (0.0 - 1.0) |
| Headphone: Set Gain | Set headphone output gain |

### Effects

| Action | Description |
|--------|-------------|
| Deck: Set Quick Effect | Set quick effect super knob (0.0 - 1.0) |
| Deck: Toggle Quick Effect | Toggle quick effect on/off |

### AutoDJ

| Action | Description |
|--------|-------------|
| AutoDJ: Enable | Enable AutoDJ mode |
| AutoDJ: Disable | Disable AutoDJ mode |
| AutoDJ: Toggle | Toggle AutoDJ on/off |
| AutoDJ: Skip Track | Skip the next track in queue |
| AutoDJ: Fade Now | Immediately fade to next track |
| AutoDJ: Shuffle Queue | Shuffle the AutoDJ queue |
| AutoDJ: Add Random Track | Add a random track to queue |
| AutoDJ: Clear Queue | Clear the entire queue |

### Playlists

| Action | Description |
|--------|-------------|
| Playlist: Send to AutoDJ | Load playlist to AutoDJ queue (top/bottom/replace) |

### Utility

| Action | Description |
|--------|-------------|
| Custom: Send Control | Send custom control command |
| Utility: Refresh Status | Force immediate status refresh |
| Utility: Refresh Playlists | Refresh playlist list |

## Feedbacks

### Deck State

| Feedback | Description |
|----------|-------------|
| Deck: Playing | True when deck is playing |
| Deck: Paused | True when deck is paused (track loaded, not playing) |
| Deck: Stopped | True when no track is loaded |
| Deck: Track Loaded | True when a track is loaded |
| Deck: Sync Enabled | True when sync is enabled |
| Deck: Keylock Enabled | True when keylock is enabled |
| Deck: Loop Enabled | True when a loop is active |
| Deck: PFL Enabled | True when headphone cue (PFL) is enabled |
| Deck: Play State (Advanced) | Color changes based on play state |

### AutoDJ State

| Feedback | Description |
|----------|-------------|
| AutoDJ: Enabled | True when AutoDJ is enabled |
| AutoDJ: Disabled | True when AutoDJ is disabled |
| AutoDJ: State (Advanced) | Color changes based on AutoDJ state |

### Recording/Broadcast

| Feedback | Description |
|----------|-------------|
| Recording: Active | True when recording is active |
| Broadcast: Active | True when broadcast/streaming is active |

### Connection

| Feedback | Description |
|----------|-------------|
| Connection: Connected | True when connected to Mixxx |
| Connection: Disconnected | True when disconnected |
| Connection: State (Advanced) | Color changes based on connection state |

## Variables

### Connection

| Variable | Description |
|----------|-------------|
| `$(mixxx:connected)` | Connection status (Yes/No) |
| `$(mixxx:mixxx_version)` | Mixxx version |
| `$(mixxx:api_ready)` | API ready status |

### Deck Variables (per deck 1-4)

| Variable | Description |
|----------|-------------|
| `$(mixxx:deck1_playing)` | Playing status (Yes/No) |
| `$(mixxx:deck1_track_loaded)` | Track loaded status |
| `$(mixxx:deck1_title)` | Track title |
| `$(mixxx:deck1_artist)` | Track artist |
| `$(mixxx:deck1_album)` | Track album |
| `$(mixxx:deck1_bpm)` | Track BPM |
| `$(mixxx:deck1_key)` | Track key |
| `$(mixxx:deck1_duration)` | Track duration (seconds) |
| `$(mixxx:deck1_duration_formatted)` | Track duration (MM:SS) |
| `$(mixxx:deck1_position)` | Playback position (0-1) |
| `$(mixxx:deck1_position_formatted)` | Playback position (MM:SS) |
| `$(mixxx:deck1_remaining_formatted)` | Time remaining (MM:SS) |
| `$(mixxx:deck1_rate)` | Playback rate/pitch |
| `$(mixxx:deck1_volume)` | Channel volume |
| `$(mixxx:deck1_gain)` | Channel gain |
| `$(mixxx:deck1_sync)` | Sync status (On/Off) |
| `$(mixxx:deck1_keylock)` | Keylock status (On/Off) |
| `$(mixxx:deck1_loop_enabled)` | Loop status (On/Off) |
| `$(mixxx:deck1_pfl)` | PFL/Headphone Cue status (On/Off) |

### AutoDJ Variables

| Variable | Description |
|----------|-------------|
| `$(mixxx:autodj_enabled)` | AutoDJ enabled (Yes/No) |
| `$(mixxx:autodj_queue_size)` | Number of tracks in queue |
| `$(mixxx:autodj_next_track)` | Next track title |
| `$(mixxx:autodj_next_artist)` | Next track artist |

### Master/Mixer Variables

| Variable | Description |
|----------|-------------|
| `$(mixxx:master_gain)` | Master gain level |
| `$(mixxx:crossfader)` | Crossfader position |

### Playlist Variables

| Variable | Description |
|----------|-------------|
| `$(mixxx:playlist_count)` | Number of playlists |
| `$(mixxx:active_playlist_id)` | Active playlist ID |
| `$(mixxx:active_playlist_name)` | Active playlist name |

### Recording/Broadcast

| Variable | Description |
|----------|-------------|
| `$(mixxx:recording_active)` | Recording active (Yes/No) |
| `$(mixxx:broadcast_active)` | Broadcast active (Yes/No) |

## Presets

The module includes pre-configured button presets organized by category:

### Deck 1-4 Presets
- Play, Pause, Toggle, Cue, Stop buttons
- Sync, Keylock, Loop, PFL toggle buttons
- Status display with track info
- BPM display
- Hotcue buttons (1-4)
- Beatloop buttons (1, 2, 4, 8 beats)

### AutoDJ Presets
- Enable/Disable/Toggle AutoDJ
- Skip, Fade, Shuffle controls
- Add Random Track
- Clear Queue
- Status display

### Playlist Presets
- Load to AutoDJ (Top, Bottom, Replace)

### Mixer Presets
- Crossfader Left/Center/Right

### Connection Presets
- Connection status
- Refresh status

## Mixxx REST API Setup

To use this module, you need a version of Mixxx with REST API support:

1. **Enable REST API**: Go to Preferences → REST API
2. **Set Port**: Default is 8989 for HTTP, 8990 for HTTPS
3. **Configure Authentication** (optional but recommended):
   - Generate a bearer token with appropriate scopes
   - Required scopes: `status:read`, `decks:read`, `control:write`, `autodj:read`, `autodj:write`, `playlists:read`, `playlists:write`
4. **Enable TLS** (recommended for remote access):
   - Enable HTTPS in Mixxx REST API settings
   - Configure certificate paths if using custom certificates

## Troubleshooting

### Connection Refused
- Verify Mixxx is running with REST API enabled
- Check the host and port settings match Mixxx configuration
- Ensure no firewall is blocking the connection

### Authentication Failed
- Verify the bearer token is correct
- Check the token has the required scopes
- Ensure the token hasn't expired

### Slow Response
- Reduce the poll interval (increase the value)
- Check network latency between Companion and Mixxx
- Ensure Mixxx isn't under heavy load

### SSL Certificate Errors
- For self-signed certificates, disable "Verify SSL Certificate"
- For production, use properly signed certificates

## Development

### Building
```bash
yarn install
yarn build
```

### Linting
```bash
yarn lint
```

### Formatting
```bash
yarn format
```

## License

MIT License - see LICENSE file for details.

## Support

For issues and feature requests, please use the [GitHub issue tracker](https://github.com/bitfocus/companion-module-mixxx/issues).
