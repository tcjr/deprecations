import { pageTitle } from 'ember-page-title';
import { Request } from '@warp-drive/ember';
import type { ReactiveDataDocument } from '@warp-drive/core/reactive';
import type { Future } from '@warp-drive/core/request';
import type { Deprecation } from '#app/data/deprecation.ts';
import DeprecationListItem from '#app/components/deprecation-list-item.gts';
import Component from '@glimmer/component';

interface AllDeprecationsSignature {
  Args: {
    model: {
      deprecations: Future<ReactiveDataDocument<Deprecation[]>>;
    };
  };
}

interface FilteredDeprecationsSignature {
  Args: {
    unfiltered: Deprecation[];
  };
  Blocks: {
    default: [filteredItems: Deprecation[]];
  };
}
class FilteredDeprecations extends Component<FilteredDeprecationsSignature> {
  get filteredItems() {
    return this.args.unfiltered.toReversed();
  }

  <template>{{yield this.filteredItems}}</template>
}

export default class AllDeprecations extends Component<AllDeprecationsSignature> {
  <template>
    {{pageTitle "Deprecations"}}
    <Request @request={{@model.deprecations}}>
      <:loading> <h2>Loading deprecations...</h2> </:loading>
      <:content as |response|>

        <FilteredDeprecations @unfiltered={{response.data}} as |deprecations|>

          <div>
            Deprecations:
            {{deprecations.length}}
            /
            {{response.data.length}}
          </div>
          <ol>
            {{#each deprecations as |deprecation|}}
              <li>
                <div class="pb-4">
                  <DeprecationListItem @deprecation={{deprecation}} />
                </div>
              </li>
            {{/each}}
          </ol>

        </FilteredDeprecations>

      </:content>

      <:error as |error|>
        <div class="error-box">
          <h2>Whoops!</h2>
          <p>We weren't able to load the deprecations!</p>
          <p class="error-message">{{error.message}}</p>
        </div>
      </:error>
    </Request>
  </template>
}
