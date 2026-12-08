import { resolve } from 'node:path';
import { defineConfig } from 'vite';
import { federation } from '@module-federation/vite';

// ABSOLUTE_IMPORT=1 applies the workaround.
const logger = { singleton: true, version: '0.0.0', requiredVersion: false };
if (process.env.ABSOLUTE_IMPORT) logger.import = resolve(import.meta.dirname, 'libs/logger/src/index.js');

export default defineConfig({
  resolve: { tsconfigPaths: true },
  build: { target: 'esnext', minify: false },
  plugins: [
    federation({
      name: 'remote',
      filename: 'remoteEntry.js',
      exposes: { './app': './src/app.js' },
      shared: {
        'pkg-core': { singleton: true },
        '@acme/logger': logger,
      },
      dts: false,
      manifest: false,
    }),
  ],
});
