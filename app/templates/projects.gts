import { pageTitle } from 'ember-page-title';
import { Request } from '@warp-drive/ember';
import type { ReactiveDataDocument } from '@warp-drive/core/reactive';
import type { Future } from '@warp-drive/core/request';
import type { Project } from '#app/data/project.ts';
import type { TOC } from '@ember/component/template-only';

interface ProjectsSignature {
  Args: {
    model: {
      projects: Future<ReactiveDataDocument<Project[]>>;
    };
  };
}

<template>
  {{pageTitle "Projects"}}
  <Request @request={{@model.projects}}>
    <:loading> <h2>Loading projects...</h2> </:loading>
    <:content as |response|>
      <ul>
        {{#each response.data as |project|}}
          <li>{{project.name}} ({{project.id}})</li>
        {{/each}}
      </ul>
    </:content>

    <:error as |error|>
      <div class="error-box">
        <h2>Whoops!</h2>
        <p>We weren't able to load the projects!</p>
        <p class="error-message">{{error.message}}</p>
      </div>
    </:error>
  </Request>
</template> satisfies TOC<ProjectsSignature>;
