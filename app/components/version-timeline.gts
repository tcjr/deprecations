import Component from '@glimmer/component';
import { type Version } from '#app/utils/versions';

const Check = <template>
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 20 20"
    fill="currentColor"
    class="h-5 w-5"
    ...attributes
  >
    <path
      fill-rule="evenodd"
      d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.857-9.809a.75.75 0 00-1.214-.882l-3.483 4.79-1.88-1.88a.75.75 0 10-1.06 1.061l2.5 2.5a.75.75 0 001.137-.089l4-5.5z"
      clip-rule="evenodd"
    />
  </svg>
</template>;

interface VersionTimelineSignature {
  Args: {
    versions: Version[];
  };
  Element: HTMLDivElement;
}

const formatDate = (date: Date) => {
  return Intl.DateTimeFormat().format(date);
};

export default class VersionTimeline extends Component<VersionTimelineSignature> {
  get sortedTimelineVersions() {
    // TODO: sort the versions
    return this.args.versions;
  }

  <template>
    <div ...attributes>
      {{!-- {{#each this.sortedTimelineVersions as |version|}}
        <div>{{version.id}}</div>
      {{/each}} --}}

      <ul class="timeline">
        {{#each this.sortedTimelineVersions as |version|}}
          <li>
            <hr />
            <div class="timeline-start">{{version.id}}</div>
            <div class="timeline-middle">
              <Check />
            </div>
            <div class="timeline-end timeline-box">{{formatDate
                version.released
              }}</div>
            <hr />
          </li>
        {{/each}}
      </ul>

    </div>
  </template>
}
