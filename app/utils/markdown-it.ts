import originalMarkdownIt from 'markdown-it';
import Shiki from '@shikijs/markdown-it';
import type { ShikiTransformer } from 'shiki';
import type { Root, Element, Text } from 'hast';
import markdownItWrapperlessFenceRule from '@olets/markdown-it-wrapperless-fence-rule';

const md = originalMarkdownIt();

// This fence rule is required because markdown-it and Shiki both try to create
// a `<pre><code>` wrapper around the code. This rule turns off the markdown-it
// wrapper and let's Shiki do it.
// eslint-disable-next-line @typescript-eslint/no-unsafe-assignment
md.renderer.rules.fence = markdownItWrapperlessFenceRule;

/**
 * Utility to extract the filename from a meta string that comes after the language
 * in a code fence.
 * Examples:
 * "{data-filename=app/templates/components/show-menu.hbs}" -> "app/templates/components/show-menu.hbs"
 * "{ data-filename=app/templates/components/show-menu.hbs }" -> "app/templates/components/show-menu.hbs"
 * "{data-filename = app/templates/components/show-menu.hbs}" -> "app/templates/components/show-menu.hbs"
 * "{ data-filename = app/templates/components/show-menu.hbs }" -> "app/templates/components/show-menu.hbs"
 */
function getFilenameFromMeta(meta: string) {
  // Match { data-filename = ... } with optional spaces
  const match = meta.match(/\{\s*data-filename\s*=\s*([^\s}]+)\s*}/);
  return match ? match[1] : undefined;
}

/*
 * Create custom transformer. This transformer will wrap the normal output
 * with a div that has an optional first child containing a filename if one is
 * specified in the code fence.
 *
 * For example, given this code fence:
 * ```gts {data-filename=app/templates/greet.gts}
 * <template>
 *  Hi
 * </template>
 * ```
 * Then, this transformer will produce this HTML:
 *
 * <div>
 *   <div class="filename gts">app/templates/greet.gts</div>
 *   <pre><code> ... regular shiki output ...</pre></code>
 * </div>
 *
 * The wrapper is ALWAYS created even if there is no filename.
 */
function transformerMetaFilename(
  options: {
    verbose?: boolean;
  } = { verbose: false }
): ShikiTransformer {
  const NAME = 'extract-filename-from-meta';
  return {
    name: NAME,

    root(hast: Root) {
      const log = (...args: unknown[]) => {
        if (options.verbose) {
          console.log(`[${NAME}]`, ...args);
        }
      };
      log(
        'root(), this.options ',
        this.options,
        'this.options.meta ',
        this.options.meta
      );
      //const wrapperChildren: Element[] = [...hast.children] as Element[];
      const wrapperChildren: Element[] = [hast as unknown as Element];

      if (this.options.meta?.__raw) {
        const lang = this.options.lang || '';
        const filename = getFilenameFromMeta(this.options.meta.__raw);
        if (filename) {
          // Create node for filename
          const filenameNode: Element = {
            type: 'element',
            tagName: 'div',
            properties: { className: `filename filename-${lang}` },
            children: [
              {
                type: 'text',
                value: filename,
              } as Text,
            ],
          };
          wrapperChildren.unshift(filenameNode);
        }
      }

      // Create a new div wrapper node
      const wrapperNode: Element = {
        type: 'element',
        tagName: 'div',
        properties: { className: 'code-with-filename' },
        children: wrapperChildren,
      };
      const rootNode: Root = {
        type: 'root',
        children: [wrapperNode],
      };
      return rootNode;
    },
  };
}

// Register the Shiki highlighter
md.use(
  await Shiki({
    langs: [
      'bash',
      'css',
      'gjs',
      'gts',
      'handlebars',
      'html',
      'javascript',
      'js',
      'json',
      // 'plaintext' <- used in our data, but not a valid language
      'shell',
      //'text', <- used in our data, but not a valid language
      'ts',
      'typescript',
    ],
    themes: {
      light: 'github-light',
      dark: 'github-dark',
    },
    defaultColor: 'light-dark()',
    transformers: [transformerMetaFilename({ verbose: false })],
  })
);

export default md;
