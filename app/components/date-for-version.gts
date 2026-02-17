import { getDateForVersion } from '#app/utils/versions.ts';
import Component from '@glimmer/component';

// This component assumes the version is for ember. Since ember-data/warp-drive
// is no longer lock step, this might have to accept the project as well.

export interface DateForVersionSignature {
  Args: {
    version: string;
    // project?: string; // "ember", "ember-cli", etc
  };
  Blocks: {
    default: [string, string];
  };
}

export default class DateForVersion extends Component<DateForVersionSignature> {
  get dateParts() {
    const date = getDateForVersion(this.args.version);

    const terse = new Intl.DateTimeFormat().format(date);
    return { full: date.toISOString(), terse };
  }

  <template>{{yield this.dateParts.full this.dateParts.terse}}</template>
}
