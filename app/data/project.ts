import { withDefaults } from '@warp-drive/core/reactive';
import type { Type } from '@warp-drive/core/types/symbols';

export interface Project {
  id: string;
  $type: 'project';
  name: string;
  [Type]: 'project';
}

export const ProjectSchema = withDefaults({
  type: 'project',
  fields: [{ name: 'name', kind: 'field' }],
});
