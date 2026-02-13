import { pageTitle } from 'ember-page-title';
import { Request } from '@warp-drive/ember';
import type { ReactiveDataDocument } from '@warp-drive/core/reactive';
import type { Future } from '@warp-drive/core/request';
import type { Deprecation } from '#app/data/deprecation.ts';
import type { TOC } from '@ember/component/template-only';
import { LinkTo } from '@ember/routing';

interface AllDeprecationsSignature {
  Args: {
    model: {
      deprecations: Future<ReactiveDataDocument<Deprecation[]>>;
    };
  };
}

<template>
  {{pageTitle "Deprecations"}}
  <Request @request={{@model.deprecations}}>
    <:loading> <h2>Loading deprecations...</h2> </:loading>
    <:content as |response|>
      <div>
        All Deprecations:
        {{response.data.length}}
      </div>
      <ul>
        {{#each response.data as |deprecation|}}
          <li>
            {{deprecation.title}}
            (<LinkTo @route="id" @model={{deprecation.id}}>
              {{~deprecation.id~}}
            </LinkTo>)
          </li>
        {{/each}}
      </ul>
    </:content>

    <:error as |error|>
      <div class="error-box">
        <h2>Whoops!</h2>
        <p>We weren't able to load the deprecations!</p>
        <p class="error-message">{{error.message}}</p>
      </div>
    </:error>
  </Request>
</template> satisfies TOC<AllDeprecationsSignature>;
