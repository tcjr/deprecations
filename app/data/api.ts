import { withResponseType } from '@warp-drive/core/request';
import type { Deprecation } from '#app/data/deprecation.ts';
import type { Project } from '#app/data/project.ts';

/** Builds a request to fetch all deprecations. */
export function getDeprecations() {
  return withResponseType<Deprecation[]>({
    url: `/api/deprecation.json`,
    method: 'GET',
  });
}

/** Builds a request to fetch a single deprecation by id. */
export function getDeprecation(id: string) {
  return withResponseType<Deprecation>({
    url: `/api/deprecation/${id}.json`,
    method: 'GET',
  });
}

/** Builds a request to fetch all projects. */
export function getProjects() {
  return withResponseType<Project[]>({
    url: `/api/project.json`,
    method: 'GET',
  });
}

/** Builds a request to fetch a single project by id. */
export function getProject(id: string) {
  return withResponseType<Project>({
    url: `/api/project/${id}.json`,
    method: 'GET',
  });
}
