import type { Deprecation } from '#app/data/deprecation.ts';
import { LinkTo } from '@ember/routing';
import Component from '@glimmer/component';
import DateForVersion from '#components/date-for-version.gts';
import { on } from '@ember/modifier';
import { fn } from '@ember/helper';

export interface DeprecationListItemSignature {
  Args: {
    deprecation: Deprecation;
  };
  Element: HTMLDivElement;
}

export default class DeprecationListItem extends Component<DeprecationListItemSignature> {
  toggleSinceVersion = (v: string) => {
    console.log('since', v);
  };
  toggleUntilVersion = (v: string) => {
    console.log('until', v);
  };

  <template>
    <article
      class="group bg-base-200 border border-base-content/50 rounded-lg p-6 transition-[border-color,background-color] duration-200 hover:border-base-content hover:bg-base-300 relative"
      style="animation-delay: 0.04s;"
      ...attributes
    >
      <div class="mb-2 flex flex-row items-baseline justify-start gap-2">
        <h3
          class="font-mono text-md font-medium text-base-content group-hover:text-base-content transition-colors duration-200 min-w-0 break-all"
        >
          <LinkTo
            @route="id"
            @model={{@deprecation.id}}
            class="hover:underline"
          >
            {{@deprecation.id}}
          </LinkTo>
        </h3>
      </div>
      <div class="flex flex-row justify-start items-start gap-8">
        <div>
          <p class="text-md text-base-content/60 line-clamp-2 mb-3">
            {{@deprecation.title}}
          </p>

          <div class="text-sm text-base-content/60 mb-2">
            Deprecated in
            <button
              class="btn btn-xs"
              type="button"
              {{on "click" (fn this.toggleSinceVersion @deprecation.since)}}
            >
              <span class="font-mono">
                v{{@deprecation.since}}
              </span>
            </button>
            {{#if @deprecation.since}}
              <span>
                <DateForVersion
                  @version={{@deprecation.since}}
                  as |date display|
                >
                  released
                  <span class="font-mono"><time
                      datetime={{date}}
                    >{{display}}</time></span>
                </DateForVersion>
              </span>
            {{/if}}
          </div>

          <div class="text-sm text-base-content/60">
            {{#if @deprecation.until}}
              Removed in
              <button
                class="btn btn-xs"
                type="button"
                {{on "click" (fn this.toggleUntilVersion @deprecation.since)}}
              >
                <span class="font-mono">
                  v{{@deprecation.until}}
                </span>
              </button>
              {{#if @deprecation.until}}
                <span>
                  <DateForVersion
                    @version={{@deprecation.until}}
                    as |date display|
                  >
                    released
                    <span class="font-mono"><time
                        datetime={{date}}
                      >{{display}}</time></span>
                  </DateForVersion>
                </span>
              {{/if}}
            {{else}}
              {{! No removal information }}
            {{/if}}

          </div>
        </div>
        <div>
          {{! NOTE: This is a box that can be displayed to the right, but is not
          currently used for anything but debugging. }}
          {{@deprecation.project}}
          <br />
          <a
            href="https://deprecations.emberjs.com/id/{{@deprecation.id}}"
          >OLD</a>
        </div>

      </div>
    </article>
  </template>
}
