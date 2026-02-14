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

const ALL_PROJECTS = ['ember', 'ember-data', 'ember-cli'];

function eq<T>(a: T, b: T) {
  return a === b;
}

interface AllDeprecationsSignature {
  Args: {
    model: {
      deprecations: Future<ReactiveDataDocument<Deprecation[]>>;
    };
  };
}

export default class AllDeprecations extends Component<AllDeprecationsSignature> {
  @tracked searchText: string = '';
  @tracked filterProject: string = '';

  searchInput = (evt: Event) => {
    const searchText = (evt.target as HTMLInputElement).value;
    this.searchText = searchText;
  };

  projectInput = (evt: Event) => {
    console.log(evt);
    const selectedValue = (evt.target as HTMLInputElement).value;
    if (selectedValue === 'all') {
      this.filterProject = '';
    } else {
      this.filterProject = selectedValue;
    }
  };

  <template>
    {{pageTitle "Deprecations"}}
    <Request @request={{@model.deprecations}}>
      <:loading> <h2>Loading deprecations...</h2> </:loading>
      <:content as |response|>

        <form>
          <label class="input">
            <SearchIcon />
            <input
              type="search"
              placeholder="Search"
              {{on "input" this.searchInput}}
            />
          </label>

          <div class="join">
            <input
              class="join-item btn"
              type="radio"
              name="projects"
              value="all"
              aria-label="All projects"
              {{on "change" this.projectInput}}
              checked={{eq this.filterProject ""}}
            />
            {{#each ALL_PROJECTS as |project|}}
              <input
                class="join-item btn"
                type="radio"
                name="projects"
                value={{project}}
                aria-label={{project}}
                {{on "change" this.projectInput}}
                checked={{eq this.filterProject project}}
              />
            {{/each}}
          </div>
        </form>

        <FilteredDeprecations
          @unfiltered={{response.data}}
          @search={{this.searchText}}
          @project={{this.filterProject}}
          as |deprecations rawresults|
        >

          <div class="py-4">
            {{deprecations.length}}
            of
            {{response.data.length}}
            deprecations
          </div>
          <ol>
            {{#each rawresults as |rawresult|}}
              {{!log "raw result" rawresult}}
              <li>
                <div class="pb-4">
                  <DeprecationListItem
                    @deprecation={{rawresult.deprecation}}
                    data-score={{rawresult.score}}
                  />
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
