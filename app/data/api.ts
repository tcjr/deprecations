import { withResponseType } from '@warp-drive/core/request';
import type { Deprecation } from '#app/data/deprecation.ts';

export function getDeprecation(id: string) {
  return withResponseType<Deprecation>({
    url: `/api/deprecation/${id}.json`,
    method: 'GET',
  });
}
