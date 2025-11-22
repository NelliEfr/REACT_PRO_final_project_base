import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import svgr from 'vite-plugin-svgr';

export default defineConfig(({ mode, command }) => {
	const isProduction = command === 'build';

	return {
		plugins: [
			react({
				jsxRuntime: 'automatic',
			}),

			svgr({
				svgrOptions: {
					icon: true,
				},
			}),
		],

		server: {
			port: 8080,
			open: true,
			host: true,
		},

		css: {
			modules: {
				localsConvention: 'camelCase',
				generateScopedName: isProduction
					? '[hash:base64:5]'
					: '[name]__[local]__[hash:base64:5]',
			},
			devSourcemap: !isProduction,
		},
	};
});
