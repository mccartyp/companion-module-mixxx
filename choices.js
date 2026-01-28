/**
 * Dropdown choice generators for Mixxx module
 *
 * Centralizes option generation for consistent dropdowns
 * across actions, feedbacks, and presets.
 */

/**
 * Get deck choices for dropdown fields
 * @returns {Array} Array of deck choice objects
 */
function deckChoices() {
	return [
		{ id: '1', label: 'Deck 1' },
		{ id: '2', label: 'Deck 2' },
		{ id: '3', label: 'Deck 3' },
		{ id: '4', label: 'Deck 4' },
	]
}

/**
 * Get deck group choices (Mixxx control group format)
 * @returns {Array} Array of group choice objects
 */
function deckGroupChoices() {
	return [
		{ id: '[Channel1]', label: 'Deck 1' },
		{ id: '[Channel2]', label: 'Deck 2' },
		{ id: '[Channel3]', label: 'Deck 3' },
		{ id: '[Channel4]', label: 'Deck 4' },
	]
}

/**
 * Get all group choices including Master and Headphone
 * @returns {Array} Array of group choice objects
 */
function allGroupChoices() {
	return [
		{ id: '[Channel1]', label: 'Deck 1' },
		{ id: '[Channel2]', label: 'Deck 2' },
		{ id: '[Channel3]', label: 'Deck 3' },
		{ id: '[Channel4]', label: 'Deck 4' },
		{ id: '[Master]', label: 'Master' },
		{ id: '[Headphone]', label: 'Headphone' },
	]
}

/**
 * Get playback command choices
 * @returns {Array} Array of playback command objects
 */
function playbackCommandChoices() {
	return [
		{ id: 'play', label: 'Play' },
		{ id: 'pause', label: 'Pause' },
		{ id: 'toggle', label: 'Toggle Play/Pause' },
	]
}

/**
 * Get AutoDJ action choices
 * @returns {Array} Array of AutoDJ action objects
 */
function autoDjActionChoices() {
	return [
		{ id: 'enable', label: 'Enable AutoDJ' },
		{ id: 'disable', label: 'Disable AutoDJ' },
		{ id: 'skip', label: 'Skip Next Track' },
		{ id: 'fade', label: 'Fade Current Track' },
		{ id: 'shuffle', label: 'Shuffle Queue' },
		{ id: 'add_random', label: 'Add Random Track' },
		{ id: 'clear', label: 'Clear Queue' },
	]
}

/**
 * Get playlist position choices for AutoDJ queue
 * @returns {Array} Array of position choice objects
 */
function playlistPositionChoices() {
	return [
		{ id: 'top', label: 'Top of Queue' },
		{ id: 'bottom', label: 'Bottom of Queue' },
		{ id: 'replace', label: 'Replace Queue' },
	]
}

/**
 * Get boolean on/off choices
 * @returns {Array} Array of on/off choice objects
 */
function onOffChoices() {
	return [
		{ id: 'on', label: 'On' },
		{ id: 'off', label: 'Off' },
	]
}

/**
 * Get boolean true/false choices
 * @returns {Array} Array of true/false choice objects
 */
function booleanChoices() {
	return [
		{ id: 'true', label: 'True' },
		{ id: 'false', label: 'False' },
	]
}

/**
 * Convert deck number to Mixxx group format
 * @param {string|number} deck - Deck number (1-4)
 * @returns {string} Mixxx group string
 */
function deckToGroup(deck) {
	return `[Channel${deck}]`
}

/**
 * Convert Mixxx group to deck number
 * @param {string} group - Mixxx group string
 * @returns {number|null} Deck number or null if not a deck group
 */
function groupToDeck(group) {
	const match = group.match(/\[Channel(\d+)\]/)
	return match ? parseInt(match[1], 10) : null
}

module.exports = {
	deckChoices,
	deckGroupChoices,
	allGroupChoices,
	playbackCommandChoices,
	autoDjActionChoices,
	playlistPositionChoices,
	onOffChoices,
	booleanChoices,
	deckToGroup,
	groupToDeck,
}
