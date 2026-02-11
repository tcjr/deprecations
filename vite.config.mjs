import { defineConfig } from 'vite';
import { extensions, ember } from '@embroider/vite';
import { babel } from '@rollup/plugin-babel';
import UnoCSS from 'unocss/vite';
// import Inspect from 'vite-plugin-inspect';

export default defineConfig({
  plugins: [
    // Inspect(),
    ember(),
    babel({
      babelHelpers: 'runtime',
      extensions,
    }),
    // UnoCSS has to come after the ember & babel plugins
    UnoCSS(),
  ],
});
