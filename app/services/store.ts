import { DeprecationSchema } from '#app/data/deprecation.ts';
import { useLegacyStore } from '@warp-drive/legacy';
import { JSONAPICache } from '@warp-drive/json-api';

const Store = useLegacyStore({
  linksMode: true,
  cache: JSONAPICache,
  handlers: [],
  schemas: [DeprecationSchema],
});

type Store = InstanceType<typeof Store>;

export default Store;
