import Component from '@glimmer/component';
import { htmlSafe } from '@ember/template';

import MarkdownIt from '#app/utils/markdown-it.ts';

export interface MdToHtmlSignature {
  Args: {
    markdown: string;
  };
  Element: HTMLDivElement;
}

export default class MdToHtml extends Component<MdToHtmlSignature> {
  get html() {
    return htmlSafe(MarkdownIt.render(this.args.markdown));
  }

  <template>
    <div ...attributes>{{this.html}}</div>
  </template>
}
