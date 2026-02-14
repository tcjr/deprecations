import type { Deprecation } from '#app/data/deprecation.ts';
import Component from '@glimmer/component';
import { cached } from '@glimmer/tracking';
import fuzziersort from 'fuzziersort';

interface FilteredDeprecationsSignature {
  Args: {
    unfiltered: Deprecation[];
    search: string;
    project: string;
  };
  Blocks: {
    default: [
      filteredItems: Deprecation[],
      itemsWithScores: {
        id: string;
        deprecation: Deprecation;
        score: number;
        exact: boolean;
      }[],
    ];
  };
}
/**
 * Filter deprecations using a search term. The filtered and sorted array is
 * yielded.
 */
export default class FilteredDeprecations extends Component<FilteredDeprecationsSignature> {
  get searchTerm() {
    return (this.args.search || '').trim();
  }

  // Limit the unfiltered items by project.
  @cached
  get _projectDeprecations() {
    const project = this.args.project || '';

    // No project specified means all
    if (!project) {
      return this.args.unfiltered;
    }

    return this.args.unfiltered.filter((deprecation) => {
      return deprecation.project === project;
    });
  }

  /** The ordered items and score information matching the search term. */
  @cached
  get rawFilteredResults() {
    if (!this.searchTerm) {
      // When there is no search term, we ape the format so our derrived code
      // can work unchanged.
      return this._projectDeprecations.map((d) => ({
        id: d.id,
        deprecation: d,
        score: 0,
        exact: false,
      }));
    }

    // The main search. We can create a scoring function to weight the keys if
    // our results are not good, but I've found them to be accurate.
    console.time('fuzzy');
    const results = fuzziersort.go(this.searchTerm, this._projectDeprecations, {
      // TODO: Replace until/since search keys here with proper filters
      keys: ['id', 'content', 'displayId', 'until', 'since'],
      threshold: 0.25,
    });
    console.timeEnd('fuzzy');

    // We yield this array as well as just the items. The UI can use this to
    // show score info.
    const resultsWithScores = results.map((r) => ({
      id: r.obj.id,
      deprecation: r.obj,
      score: r.score,
      exact: r.score === 1,
      // This is how you would highlight the matches, but we're not using it yet.
      // h0: r[0].highlight('*', '*'),
      // h1: r[1].highlight('*', '*'),
    }));
    return resultsWithScores;
  }

  /** The ordered items matching the search term. */
  get filteredItems() {
    return this.rawFilteredResults.map((r) => r.deprecation);
  }

  <template>{{yield this.filteredItems this.rawFilteredResults}}</template>
}
