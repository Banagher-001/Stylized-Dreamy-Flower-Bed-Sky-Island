import { defineConfig } from 'vite';

export default defineConfig({
  base: './',
  plugins: [{
    name: 'preload-courtyard',
    apply: 'build',
    transformIndexHtml(_html, { bundle }) {
      // Start fetching the default tour and its static imports with the entry module.
      if (!bundle) return;
      const tour = Object.values(bundle).find(file =>
        file.type === 'chunk' && file.facadeModuleId?.endsWith('/tour/startTourPrototype.ts'));
      if (tour?.type !== 'chunk') return;
      const modules = new Set([tour.fileName]);
      for (const name of modules) {
        const chunk = bundle[name];
        if (chunk?.type === 'chunk') {
          for (const dep of chunk.imports) if (bundle[dep]) modules.add(dep);
        }
      }
      return [...modules].map(fileName => ({
        tag: 'link',
        attrs: { rel: 'modulepreload', crossorigin: '', href: './' + fileName },
      }));
    },
  }],
  build: {
    rolldownOptions: {
      output: {
        codeSplitting: {
          groups: [
            { name: 'three-core', test: /node_modules\/three\/build\/three\.core\.js$/ },
            { name: 'three-renderer', test: /node_modules\/three\/build\/three\.module\.js$/ },
          ],
        },
      },
    },
  },
});
