import { pageTitle } from 'ember-page-title';
import { Request } from '@warp-drive/ember';
import type { ReactiveDataDocument } from '@warp-drive/core/reactive';
import type { Future } from '@warp-drive/core/request';
import type { Deprecation } from '#app/data/deprecation.ts';
import type { TOC } from '@ember/component/template-only';
import { LinkTo } from '@ember/routing';
import DeprecationListItem from '#app/components/deprecation-list-item.gts';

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
      <ol>
        {{#each response.data as |deprecation|}}
          <li>
            {{!-- {{deprecation.title}}
            (<LinkTo @route="id" @model={{deprecation.id}}>
              {{~deprecation.id~}}
            </LinkTo>) --}}
            <div class="pb-4">
              <DeprecationListItem @deprecation={{deprecation}} />
            </div>
          </li>
        {{/each}}
      </ol>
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
