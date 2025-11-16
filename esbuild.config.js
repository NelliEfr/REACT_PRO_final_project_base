const esbuild = require('esbuild');
const cssModulesPlugin = require('esbuild-css-modules-plugin');
const svgrPlugin = require('esbuild-plugin-svgr');
const serve = require('esbuild-serve');
const path = require('path');
const fs = require('fs');
const dotenv = require('dotenv');

const outdir = 'dist';
const NODE_ENV = process.env.NODE_ENV || 'development';

dotenv.config({
	path: path.resolve(
		__dirname,
		NODE_ENV === 'production' ? '.env.production' : '.env.development'
	),
});

// Копируем index.html
fs.copyFileSync(
	path.resolve('public/index.html'),
	path.resolve(outdir, 'index.html')
);

esbuild
	.build({
		entryPoints: ['src/index.tsx'],
		bundle: true,
		outdir,
		sourcemap: true,
		target: ['es2017'],
		loader: {
			'.png': 'file',
			'.jpg': 'file',
			'.svg': 'file', // SVG через SVGR будем обрабатывать плагином
		},
		plugins: [
			cssModulesPlugin({
				inject: true, // вставка CSS в <head>
				localsConvention: 'camelCaseOnly',
				pattern: '[name]__[local]',
			}),
			svgrPlugin({
				svgrOptions: { icon: true },
			}),
		],
		define: {
			'process.env.NODE_ENV': JSON.stringify(NODE_ENV),
		},
	})
	.then(() => {
		console.log('✅ Build complete');
		if (NODE_ENV === 'development') {
			serve({ servedir: outdir, port: 3000 });
		}
	});
