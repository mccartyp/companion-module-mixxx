import js from '@eslint/js'

export default [
	js.configs.recommended,
	{
		languageOptions: {
			ecmaVersion: 2022,
			sourceType: 'commonjs',
			globals: {
				console: 'readonly',
				module: 'readonly',
				require: 'readonly',
				process: 'readonly',
				__dirname: 'readonly',
				__filename: 'readonly',
				Buffer: 'readonly',
				setInterval: 'readonly',
				clearInterval: 'readonly',
				setTimeout: 'readonly',
				clearTimeout: 'readonly',
				Promise: 'readonly',
				URL: 'readonly',
			},
		},
		rules: {
			'no-unused-vars': ['error', { argsIgnorePattern: '^_' }],
			'no-console': 'off',
			semi: ['error', 'never'],
			quotes: ['error', 'single', { avoidEscape: true }],
		},
	},
	{
		ignores: ['node_modules/**', 'dist/**'],
	},
]
