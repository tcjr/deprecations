import type Store from '#app/services/store.ts';
import Route from '@ember/routing/route';
import { service } from '@ember/service';
import { getDeprecation } from '#app/data/api.ts';

export default class IdRoute extends Route {
  @service declare store: Store;

  model(params: { deprecation_id: string }) {
    return {
      deprecationId: params.deprecation_id,
      deprecation: this.store.request(getDeprecation(params.deprecation_id)),
    };
  }
}
