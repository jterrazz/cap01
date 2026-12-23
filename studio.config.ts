import { docs } from '@jterrazz/documentation/config';
import { defineConfig } from '@jterrazz/typescript/config';

export default defineConfig({ presets: [docs()], docs: { public: true } });
