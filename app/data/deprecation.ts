import { withDefaults } from '@warp-drive/core/reactive';
import type { Type } from '@warp-drive/core/types/symbols';

export interface Deprecation {
  id: string;
  $type: 'deprecation';
  html: string;
  content: string;
  title: string;
  since: string;
  until: string;
  displayId: string | null;
  project: 'ember' | 'ember-cli' | 'ember-data';
  [Type]: 'deprecation';
}

export const DeprecationSchema = withDefaults({
  type: 'deprecation',
  fields: [
    { name: 'html', kind: 'field' },
    { name: 'content', kind: 'field' },
    { name: 'title', kind: 'field' },
    { name: 'since', kind: 'field' },
    { name: 'until', kind: 'field' },
    { name: 'displayId', kind: 'field' },
    { name: 'project', kind: 'field' },
  ],
});
