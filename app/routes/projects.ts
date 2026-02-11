import type Store from '#app/services/store.ts';
import Route from '@ember/routing/route';
import { service } from '@ember/service';
import { getProjects } from '#app/data/api.ts';

export default class ProjectsRoute extends Route {
  @service declare store: Store;

  model() {
    return {
      projects: this.store.request(getProjects()),
    };
  }
}
