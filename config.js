/**
 * Configuration schema for Mixxx Companion module
 *
 * Defines all user-configurable settings including:
 * - Connection settings (host, protocol, port)
 * - Authentication (bearer token)
 * - Polling and timeout intervals
 */

const { Regex } = require('@companion-module/base')

/**
 * Default ports for Mixxx REST API
 */
const DEFAULT_HTTP_PORT = 8989
const DEFAULT_HTTPS_PORT = 8990

/**
 * Get configuration field definitions for the module
 * @returns {Array} Array of configuration field objects
 */
function getConfigFields() {
	return [
		{
			type: 'static-text',
			id: 'info',
			width: 12,
			label: 'Information',
			value: 'This module controls Mixxx DJ software via its REST API. Configure the connection settings below.',
		},
		{
			type: 'textinput',
			id: 'host',
			label: 'Mixxx Host',
			width: 8,
			default: '127.0.0.1',
			tooltip: 'IP address or hostname of the Mixxx instance',
			regex: Regex.HOSTNAME,
		},
		{
			type: 'dropdown',
			id: 'protocol',
			label: 'Protocol',
			width: 4,
			default: 'http',
			choices: [
				{ id: 'http', label: 'HTTP' },
				{ id: 'https', label: 'HTTPS' },
			],
			tooltip: 'HTTPS is recommended when using bearer tokens, especially outside localhost',
		},
		{
			type: 'number',
			id: 'port',
			label: 'Port',
			width: 4,
			default: DEFAULT_HTTP_PORT,
			min: 1,
			max: 65535,
			tooltip: `Default: ${DEFAULT_HTTP_PORT} for HTTP, ${DEFAULT_HTTPS_PORT} for HTTPS`,
		},
		{
			type: 'static-text',
			id: 'port_hint',
			width: 8,
			label: '',
			value: `Mixxx defaults: HTTP = ${DEFAULT_HTTP_PORT}, HTTPS = ${DEFAULT_HTTPS_PORT}`,
		},
		{
			type: 'checkbox',
			id: 'useToken',
			label: 'Use Bearer Token Authentication',
			width: 6,
			default: false,
			tooltip: 'Enable if Mixxx REST API is configured to require authentication',
		},
		{
			type: 'textinput',
			id: 'token',
			label: 'Bearer Token',
			width: 6,
			default: '',
			tooltip: 'Bearer token generated in Mixxx REST API settings',
			isVisible: (config) => config.useToken === true,
		},
		{
			type: 'static-text',
			id: 'auth_warning',
			width: 12,
			label: 'Security Note',
			value:
				'When using bearer tokens outside of localhost, HTTPS is strongly recommended to protect credentials in transit.',
			isVisible: (config) => config.useToken === true && config.protocol === 'http',
		},
		{
			type: 'number',
			id: 'pollInterval',
			label: 'Status Poll Interval (ms)',
			width: 4,
			default: 1000,
			min: 250,
			max: 60000,
			tooltip: 'How often to poll Mixxx for status updates (250-60000ms)',
		},
		{
			type: 'number',
			id: 'requestTimeout',
			label: 'Request Timeout (ms)',
			width: 4,
			default: 5000,
			min: 1000,
			max: 30000,
			tooltip: 'Timeout for API requests (1000-30000ms)',
		},
		{
			type: 'checkbox',
			id: 'rejectUnauthorized',
			label: 'Verify SSL Certificate',
			width: 4,
			default: true,
			tooltip: 'Disable to allow self-signed certificates (not recommended for production)',
			isVisible: (config) => config.protocol === 'https',
		},
	]
}

/**
 * Validate configuration values
 * @param {Object} config - Configuration object to validate
 * @returns {Object} Object with isValid boolean and optional error message
 */
function validateConfig(config) {
	if (!config.host || config.host.trim() === '') {
		return { isValid: false, error: 'Host is required' }
	}

	if (!config.port || config.port < 1 || config.port > 65535) {
		return { isValid: false, error: 'Port must be between 1 and 65535' }
	}

	if (config.useToken && (!config.token || config.token.trim() === '')) {
		return { isValid: false, error: 'Bearer token is required when authentication is enabled' }
	}

	if (config.pollInterval < 250 || config.pollInterval > 60000) {
		return { isValid: false, error: 'Poll interval must be between 250 and 60000ms' }
	}

	if (config.requestTimeout < 1000 || config.requestTimeout > 30000) {
		return { isValid: false, error: 'Request timeout must be between 1000 and 30000ms' }
	}

	return { isValid: true }
}

/**
 * Get the suggested port based on protocol
 * @param {string} protocol - 'http' or 'https'
 * @returns {number} Default port for the protocol
 */
function getDefaultPort(protocol) {
	return protocol === 'https' ? DEFAULT_HTTPS_PORT : DEFAULT_HTTP_PORT
}

module.exports = {
	getConfigFields,
	validateConfig,
	getDefaultPort,
	DEFAULT_HTTP_PORT,
	DEFAULT_HTTPS_PORT,
}
