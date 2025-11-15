const esbuild = require('esbuild');
const path = require('path');
require('dotenv').config({ path: path.resolve(__dirname, '.env') });

const buildOptions = {
	entryPoints: ['./src/index.tsx'],
	bundle: true,
	outdir: 'dist',
	sourcemap: true,
	minify: process.env.NODE_ENV === 'production',
	define: {
		'process.env.API_URL': JSON.stringify(process.env.API_URL),
		'process.env.NODE_ENV': JSON.stringify(
			process.env.NODE_ENV || 'development'
		),
	},
	loader: {
		'.png': 'file',
		'.jpg': 'file',
		'.svg': 'file',
		'.css': 'css',
	},
	platform: 'browser',
	target: 'es2020',
};

async function build() {
	try {
		if (process.env.NODE_ENV === 'development') {
			const context = await esbuild.context(buildOptions);
			await context.watch();
			console.log('✅ Esbuild watching for changes...');
		} else {
			await esbuild.build(buildOptions);
			console.log('✅ Esbuild production build completed!');
		}
	} catch (error) {
		console.error('❌ Build failed:', error);
		process.exit(1);
	}
}

build();
