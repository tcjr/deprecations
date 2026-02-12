import type { Deprecation } from '#app/data/deprecation.ts';
import type { TOC } from '@ember/component/template-only';
import type { ReactiveDataDocument } from '@warp-drive/core/reactive';
import type { Future } from '@warp-drive/core/request';
import { pageTitle } from 'ember-page-title';
import { Request } from '@warp-drive/ember';
import MdToHtml from '#app/components/md-to-html.gts';

interface IdSignature {
  Args: {
    model: {
      deprecation: Future<ReactiveDataDocument<Deprecation>>;
      deprecationId: string;
    };
  };
}

<template>
  {{pageTitle @model.deprecationId}}
  <Request @request={{@model.deprecation}}>
    <:loading> <h2>Loading deprecation...</h2> </:loading>
    <:error as |error|>
      <div class="error-box">
        <h2>Whoops!</h2>
        <p>We weren't able to load this deprecation!</p>
        <p class="error-message">{{error.message}}</p>
      </div>
    </:error>
    <:content as |response|>
      {{#let response.data as |deprecation|}}
        <div>
          {{deprecation.title}}
          ({{deprecation.id}})
          <br />
          since:
          {{deprecation.since}}
          until:
          {{deprecation.until}}
        </div>
        <MdToHtml @markdown={{deprecation.content}} />

        <pre>{{!deprecation.content}}</pre>
      {{/let}}
    </:content>
  </Request>
</template> satisfies TOC<IdSignature>;
