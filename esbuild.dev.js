const esbuild = require('esbuild');
const cssModulesPlugin = require('esbuild-css-modules-plugin');
const svgrPlugin = require('esbuild-plugin-svgr');
const serve = require('esbuild-serve');
const path = require('path');
const fs = require('fs');
const dotenv = require('dotenv');

const outdir = 'dist';
const NODE_ENV = process.env.NODE_ENV || 'development';

const envFile =
	NODE_ENV === 'production' ? '.env.production' : '.env.development';
dotenv.config({ path: path.resolve(__dirname, envFile) });

function copyHtml() {
	const src = path.resolve('public/index.html');
	const dest = path.resolve(outdir, 'index.html');
	fs.copyFileSync(src, dest);
	console.log('✔ index.html copied');
}
copyHtml();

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
			'.svg': 'file',
		},
		plugins: [
			cssModulesPlugin({
				inject: true,
				localsConvention: 'camelCaseOnly',
			}),
			svgrPlugin({
				svgrOptions: { icon: true },
			}),
		],
		define: {
			'process.env.API_URL': JSON.stringify(process.env.API_URL || ''),
			'process.env.NODE_ENV': JSON.stringify(NODE_ENV),
		},
		watch:
			NODE_ENV === 'development'
				? {
						onRebuild(error) {
							if (error) console.error('❌ rebuild failed:', error);
							else console.log('✅ rebuild succeeded');
						},
				  }
				: false,
	})
	.then(() => {
		console.log(`🚀 esbuild build complete [mode: ${NODE_ENV}]`);

		if (NODE_ENV === 'development') {
			serve({
				servedir: outdir,
				port: 3000,
			});
		}
	})
	.catch((err) => {
		console.error(err);
		process.exit(1);
	});
