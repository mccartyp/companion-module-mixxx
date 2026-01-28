/**
 * Field factory helpers for consistent UI elements
 *
 * Provides utility functions for creating standardized form fields
 * used across actions, feedbacks, and configuration.
 */

/**
 * Create a text input field
 * @param {string} id - Field identifier
 * @param {string} label - Display label
 * @param {string} defaultValue - Default value
 * @param {Object} options - Additional options
 * @returns {Object} Field definition
 */
function textInput(id, label, defaultValue = '', options = {}) {
	return {
		type: 'textinput',
		id,
		label,
		default: defaultValue,
		...options,
	}
}

/**
 * Create a number input field
 * @param {string} id - Field identifier
 * @param {string} label - Display label
 * @param {number} defaultValue - Default value
 * @param {number} min - Minimum value
 * @param {number} max - Maximum value
 * @param {Object} options - Additional options
 * @returns {Object} Field definition
 */
function numberInput(id, label, defaultValue, min, max, options = {}) {
	return {
		type: 'number',
		id,
		label,
		default: defaultValue,
		min,
		max,
		...options,
	}
}

/**
 * Create a dropdown field
 * @param {string} id - Field identifier
 * @param {string} label - Display label
 * @param {Array} choices - Array of {id, label} objects
 * @param {string} defaultValue - Default value (id)
 * @param {Object} options - Additional options
 * @returns {Object} Field definition
 */
function dropdown(id, label, choices, defaultValue, options = {}) {
	return {
		type: 'dropdown',
		id,
		label,
		choices,
		default: defaultValue,
		...options,
	}
}

/**
 * Create a checkbox field
 * @param {string} id - Field identifier
 * @param {string} label - Display label
 * @param {boolean} defaultValue - Default checked state
 * @param {Object} options - Additional options
 * @returns {Object} Field definition
 */
function checkbox(id, label, defaultValue = false, options = {}) {
	return {
		type: 'checkbox',
		id,
		label,
		default: defaultValue,
		...options,
	}
}

/**
 * Create a static text field for display
 * @param {string} id - Field identifier
 * @param {string} label - Display label
 * @param {string} value - Text to display
 * @param {Object} options - Additional options
 * @returns {Object} Field definition
 */
function staticText(id, label, value, options = {}) {
	return {
		type: 'static-text',
		id,
		label,
		value,
		...options,
	}
}

module.exports = {
	textInput,
	numberInput,
	dropdown,
	checkbox,
	staticText,
}
