import { defineConfig } from 'vite';
import { extensions, ember } from '@embroider/vite';
import { babel } from '@rollup/plugin-babel';
import tailwindcss from '@tailwindcss/vite';
// import Inspect from 'vite-plugin-inspect';

export default defineConfig({
  plugins: [
    tailwindcss(),
    // Inspect(),
    ember(),
    babel({
      babelHelpers: 'runtime',
      extensions,
    }),
  ],
});
