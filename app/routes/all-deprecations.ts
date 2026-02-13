import type Store from '#app/services/store.ts';
import Route from '@ember/routing/route';
import { service } from '@ember/service';
import { getDeprecations } from '#app/data/api.ts';

export default class AllDeprecationsRoute extends Route {
  @service declare store: Store;

  model() {
    return {
      deprecations: this.store.request(getDeprecations()),
    };
  }
}
