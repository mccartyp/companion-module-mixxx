/**
 * HTTP client for Mixxx REST API communication
 *
 * Provides a promise-based HTTP client with:
 * - Support for HTTP and HTTPS
 * - Bearer token authentication
 * - Request serialization to prevent overwhelming the API
 * - Configurable timeouts
 * - Error handling and logging
 */

const http = require('http')
const https = require('https')

/**
 * HTTP client class for Mixxx API requests
 */
class MixxxHttpClient {
	/**
	 * Create a new HTTP client instance
	 * @param {Object} instance - Companion module instance for logging
	 */
	constructor(instance) {
		this.instance = instance
		this.config = null
		this.httpAgent = null
		this.httpsAgent = null
		this.requestQueue = Promise.resolve()
	}

	/**
	 * Update client configuration
	 * @param {Object} config - New configuration object
	 */
	updateConfig(config) {
		this.config = config
		this.resetAgents()
	}

	/**
	 * Reset HTTP agents (call after config changes or connection errors)
	 */
	resetAgents() {
		if (this.httpAgent) {
			this.httpAgent.destroy()
			this.httpAgent = null
		}
		if (this.httpsAgent) {
			this.httpsAgent.destroy()
			this.httpsAgent = null
		}
	}

	/**
	 * Get or create the appropriate HTTP agent
	 * @returns {Object} HTTP or HTTPS agent
	 */
	getAgent() {
		const isHttps = this.config.protocol === 'https'

		if (isHttps) {
			if (!this.httpsAgent) {
				this.httpsAgent = new https.Agent({
					keepAlive: true,
					maxSockets: 2,
					rejectUnauthorized: this.config.rejectUnauthorized !== false,
				})
			}
			return this.httpsAgent
		} else {
			if (!this.httpAgent) {
				this.httpAgent = new http.Agent({
					keepAlive: true,
					maxSockets: 2,
				})
			}
			return this.httpAgent
		}
	}

	/**
	 * Build the base URL for API requests
	 * @returns {string} Base URL
	 */
	getBaseUrl() {
		const protocol = this.config.protocol || 'http'
		const host = this.config.host || '127.0.0.1'
		const port = this.config.port || 8989
		return `${protocol}://${host}:${port}`
	}

	/**
	 * Get authorization headers if token is configured
	 * @returns {Object} Headers object
	 */
	getAuthHeaders() {
		const headers = {
			'Content-Type': 'application/json',
			Accept: 'application/json',
		}

		if (this.config.useToken && this.config.token) {
			headers['Authorization'] = `Bearer ${this.config.token}`
		}

		return headers
	}

	/**
	 * Make an HTTP request to the Mixxx API
	 * @param {string} method - HTTP method (GET, POST, etc.)
	 * @param {string} path - API endpoint path
	 * @param {Object|null} body - Request body for POST requests
	 * @returns {Promise<Object>} Response object with status and data
	 */
	async request(method, path, body = null) {
		// Serialize requests to prevent overwhelming the API
		const result = new Promise((resolve, reject) => {
			this.requestQueue = this.requestQueue.then(async () => {
				try {
					const response = await this._makeRequest(method, path, body)
					resolve(response)
				} catch (error) {
					reject(error)
				}
			})
		})

		return result
	}

	/**
	 * Internal method to perform the actual HTTP request
	 * @param {string} method - HTTP method
	 * @param {string} path - API endpoint path
	 * @param {Object|null} body - Request body
	 * @returns {Promise<Object>} Response object
	 */
	async _makeRequest(method, path, body) {
		return new Promise((resolve, reject) => {
			if (!this.config) {
				reject(new Error('HTTP client not configured'))
				return
			}

			const url = new URL(path, this.getBaseUrl())
			const isHttps = this.config.protocol === 'https'
			const httpModule = isHttps ? https : http

			const options = {
				hostname: url.hostname,
				port: url.port,
				path: url.pathname + url.search,
				method: method,
				headers: this.getAuthHeaders(),
				agent: this.getAgent(),
				timeout: this.config.requestTimeout || 5000,
			}

			// Handle self-signed certificates for HTTPS
			if (isHttps && this.config.rejectUnauthorized === false) {
				options.rejectUnauthorized = false
			}

			const req = httpModule.request(options, (res) => {
				let data = ''

				res.on('data', (chunk) => {
					data += chunk
				})

				res.on('end', () => {
					let parsedData = null

					if (data) {
						try {
							parsedData = JSON.parse(data)
						} catch (e) {
							// Response may not be JSON
							parsedData = data
						}
					}

					if (res.statusCode >= 200 && res.statusCode < 300) {
						resolve({
							status: res.statusCode,
							data: parsedData,
						})
					} else if (res.statusCode === 207) {
						// Multi-status response (some commands may have failed)
						resolve({
							status: res.statusCode,
							data: parsedData,
							isMultiStatus: true,
						})
					} else {
						const error = new Error(parsedData?.error || `HTTP ${res.statusCode}`)
						error.status = res.statusCode
						error.data = parsedData
						reject(error)
					}
				})
			})

			req.on('error', (error) => {
				this.instance.log('error', `HTTP request error: ${error.message}`)
				this.resetAgents()
				reject(error)
			})

			req.on('timeout', () => {
				req.destroy()
				const error = new Error('Request timeout')
				error.code = 'ETIMEDOUT'
				reject(error)
			})

			if (body) {
				req.write(JSON.stringify(body))
			}

			req.end()
		})
	}

	/**
	 * GET request helper
	 * @param {string} path - API endpoint path
	 * @returns {Promise<Object>} Response object
	 */
	async get(path) {
		return this.request('GET', path)
	}

	/**
	 * POST request helper
	 * @param {string} path - API endpoint path
	 * @param {Object} body - Request body
	 * @returns {Promise<Object>} Response object
	 */
	async post(path, body) {
		return this.request('POST', path, body)
	}

	/**
	 * Clean up resources
	 */
	destroy() {
		this.resetAgents()
	}
}

module.exports = {
	MixxxHttpClient,
}
