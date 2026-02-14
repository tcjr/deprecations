import { pageTitle } from 'ember-page-title';
import { Request } from '@warp-drive/ember';
import type { ReactiveDataDocument } from '@warp-drive/core/reactive';
import type { Future } from '@warp-drive/core/request';
import type { Deprecation } from '#app/data/deprecation.ts';
import DeprecationListItem from '#app/components/deprecation-list-item.gts';
import Component from '@glimmer/component';
import { on } from '@ember/modifier';
import { tracked } from '@glimmer/tracking';
import FilteredDeprecations from '#app/components/filtered-deprecations.gts';
import SearchIcon from '#app/components/icons/search.gts';

interface AllDeprecationsSignature {
  Args: {
    model: {
      deprecations: Future<ReactiveDataDocument<Deprecation[]>>;
    };
  };
}

export default class AllDeprecations extends Component<AllDeprecationsSignature> {
  @tracked searchText: string = '';

  searchInput = (evt: Event) => {
    const searchText = (evt.target as HTMLInputElement).value;
    console.log('SEARCH: ', searchText);
    this.searchText = searchText;
  };

  <template>
    {{pageTitle "Deprecations"}}
    <Request @request={{@model.deprecations}}>
      <:loading> <h2>Loading deprecations...</h2> </:loading>
      <:content as |response|>

        <label class="input">
          <SearchIcon />
          <input
            type="search"
            placeholder="Search"
            {{on "input" this.searchInput}}
          />
        </label>

        <FilteredDeprecations
          @unfiltered={{response.data}}
          @search={{this.searchText}}
          as |deprecations rawresults|
        >
          {{log "Filtered raw results" rawresults}}

          <div class="py-4">
            Deprecations:
            {{deprecations.length}}
            /
            {{response.data.length}}
          </div>
          <ol>
            {{#each rawresults as |rawresult|}}
              {{!log "raw result" rawresult}}
              <li>
                {{#if rawresult.exact}}
                  <div>EXACT MATCH</div>
                {{/if}}
                <div class="pb-4">
                  <DeprecationListItem @deprecation={{rawresult.deprecation}} />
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
