/**
 * Upgrade scripts for Mixxx Companion module
 *
 * Handles configuration and action migrations between module versions
 * to ensure backwards compatibility when users update the module.
 */

/**
 * Get upgrade scripts for the module
 * @returns {Array} Array of upgrade script functions
 */
function getUpgradeScripts() {
	return [
		// Placeholder for future upgrades
		// Each upgrade script should be a function that takes the old config
		// and returns the upgraded config

		// Example upgrade script structure:
		// function upgradeV1_0_0ToV1_1_0(context, props) {
		//   const result = {
		//     updatedConfig: null,
		//     updatedActions: [],
		//     updatedFeedbacks: [],
		//   }
		//
		//   // Perform upgrades here
		//
		//   return result
		// }
	]
}

module.exports = {
	getUpgradeScripts,
}
