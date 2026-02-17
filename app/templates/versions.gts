import { pageTitle } from 'ember-page-title';
import Component from '@glimmer/component';
import { VERSIONS } from '#app/utils/versions.ts';
import VersionTimeline from '#app/components/version-timeline.gts';

export default class AllDeprecations extends Component {
  get someVersions() {
    // just show the last 5 for now
    // return VERSIONS.slice(-5);
    return VERSIONS;
  }
  <template>
    {{pageTitle "Versions"}}

    <div>
      <h2>Versions</h2>
      <VersionTimeline @versions={{this.someVersions}} />
    </div>
  </template>
}
