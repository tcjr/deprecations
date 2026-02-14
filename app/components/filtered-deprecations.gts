import type { Deprecation } from '#app/data/deprecation.ts';
import Component from '@glimmer/component';
import { cached } from '@glimmer/tracking';
import fuzziersort from 'fuzziersort';

interface FilteredDeprecationsSignature {
  Args: {
    unfiltered: Deprecation[];
    search: string;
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

  /** The ordered items and score information matching the search term. */
  @cached
  get rawFilteredResults() {
    if (!this.searchTerm) {
      // When there is no search term, we ape the format so our derrived code
      // can work unchanged.
      return this.args.unfiltered.map((d) => ({
        id: d.id,
        deprecation: d,
        score: 0,
        exact: false,
      }));
    }

    // The main search. We can create a scoring function to weight the keys if
    // our results are not good, but I've found them to be accurate.
    const results = fuzziersort.go(this.searchTerm, this.args.unfiltered, {
      keys: ['id', 'content', 'displayId', 'until', 'since'],
    });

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
