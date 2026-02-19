import { withDefaults } from '@warp-drive/core/reactive';
import type { Type } from '@warp-drive/core/types/symbols';

export interface Version {
  id: string;
  $type: 'version';
  released: string; // NOTE: this a date
  [Type]: 'version';
}

export const VersionSchema = withDefaults({
  type: 'version',
  fields: [{ name: 'released', kind: 'field' }],
});
