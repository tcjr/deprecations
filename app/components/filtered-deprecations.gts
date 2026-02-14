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

  @cached
  get rawFilteredResults() {
    if (!this.searchTerm) {
      console.log('NOT FILTERING');
      return this.args.unfiltered.map((d) => ({
        id: d.id,
        deprecation: d,
        score: 0,
      }));
    }
    console.log('FILTERING...');
    const results = fuzziersort.go(this.searchTerm, this.args.unfiltered, {
      keys: ['id', 'content', 'until', 'since'],
      //limit: 10,
    });
    console.log('RESULTS', results);
    const resultsWithScores = results.map((r) => ({
      id: r.obj.id,
      deprecation: r.obj,
      score: r.score,
    }));
    return resultsWithScores;
  }

  get filteredItems() {
    return this.rawFilteredResults.map((r) => r.deprecation);
  }

  <template>{{yield this.filteredItems this.rawFilteredResults}}</template>
}
