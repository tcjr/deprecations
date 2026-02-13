import type { Deprecation } from '#app/data/deprecation.ts';
import { LinkTo } from '@ember/routing';
import Component from '@glimmer/component';
import DateForVersion from '#components/date-for-version.gts';

export interface DeprecationListItemSignature {
  Args: {
    deprecation: Deprecation;
  };
  Element: HTMLDivElement;
}

export default class DeprecationListItem extends Component<DeprecationListItemSignature> {
  <template>
    <article
      class="group bg-bg-subtle border border-border rounded-lg p-4 sm:p-6 transition-[border-color,background-color] duration-200 hover:border-border-hover hover:bg-bg-muted cursor-pointer relative focus-within:outline-none focus-within:ring-2 focus-within:ring-offset-bg focus-within:ring-offset-2 focus-within:ring-fg/50 focus-within:bg-bg-muted focus-within:border-border-hover motion-safe:animate-fade-in motion-safe:animate-fill-both"
      style="animation-delay: 0.04s;"
      ...attributes
    >
      <!---->
      <div class="mb-2 flex items-baseline justify-start gap-2">
        <h3
          class="font-mono text-sm sm:text-base font-medium text-fg group-hover:text-fg transition-colors duration-200 min-w-0 break-all"
        >
          <LinkTo
            @route="id"
            @model={{@deprecation.id}}
            class="decoration-none scroll-mt-48 scroll-mb-6 after:content-[''] after:absolute after:inset-0"
          >
            {{@deprecation.id}}
          </LinkTo>

        </h3>
      </div>
      <div class="flex justify-start items-start gap-4 sm:gap-8">
        <div class="min-w-0">
          <p class="text-fg-muted text-xs sm:text-sm line-clamp-2 mb-2 sm:mb-3">
            <span>{{@deprecation.title}}</span>
          </p>
          <div
            class="flex flex-wrap items-center gap-x-3 sm:gap-x-4 gap-y-2 text-xs text-fg-muted"
          >
            <dl class="flex items-center gap-4 m-0">
              <!---->
              <div class="flex items-center gap-1.5">
                <dt>Deprecated since</dt>
                <dd>
                  <span>
                    {{@deprecation.since}}
                  </span>
                  {{#if @deprecation.since}}
                    <span>
                      <DateForVersion
                        @version={{@deprecation.since}}
                        as |date display|
                      >
                        ~

                        <time datetime={{date}}>{{display}}</time>

                      </DateForVersion>
                      {{! <time
                      datetime="2022-06-17T23:36:52.502Z"
                      title="Jun 17, 2022, 6:36 PM CDT"
                    >Jun 17, 2022</time> }}
                    </span>
                  {{/if}}
                </dd>
              </div>
              <!---->
            </dl>
          </div>
          <dl
            class="sm:hidden flex items-center gap-4 mt-2 text-xs text-fg-muted m-0"
          >
            <div class="flex items-center gap-1.5">
              <dt class="sr-only">Weekly downloads</dt>
              <dd class="flex items-center gap-1.5">
                <span
                  class="i-carbon:chart-line w-3.5 h-3.5"
                  aria-hidden="true"
                >
                </span>
                <span class="font-mono">173,378/w</span>
              </dd>
            </div>
          </dl>
        </div>
        <span aria-hidden="true" class="flex-shrink-1 flex-grow-1">
        </span>
        <div class="hidden sm:flex flex-col gap-2 shrink-0">
          <div class="text-fg-subtle flex items-start gap-2 justify-end">
            <span class="font-mono text-xs truncate max-w-32" title="1.0.3">
              v1.0.3</span>
            <!---->
          </div>
          <div class="text-fg-subtle gap-2 flex items-center justify-end">
            <span class="i-carbon:chart-line w-3.5 h-3.5" aria-hidden="true">
            </span>
            <span class="font-mono text-xs">173,378 / week</span>
          </div>
        </div>
      </div>
      <!---->
    </article>
  </template>
}
