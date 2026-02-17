interface VersionInfo {
  id: string;
  released: string;
  lts?: boolean;
}
// Quick and dirty table of versions used in the app
const DATE_FOR_VERSION: Record<string, Omit<VersionInfo, 'id'>> = {
  // TODO: find the dates for these two
  'Glimmer Internals': { released: '1969-02-01T19:31:40Z' },
  'Upcoming Features': { released: '1969-02-01T19:31:40Z' },
  '1.7.0': { released: '2014-10-23T20:38:07Z' },
  '1.8.0': { released: '2014-10-28T04:17:18Z' },
  '1.9.0': { released: '2014-12-09T22:46:58Z' },
  '1.11.0': { released: '2015-03-28T20:14:21Z' },
  '1.12.0': { released: '2015-05-14T04:55:10Z' },
  '1.13.0': { released: '2015-06-16T18:56:37Z' },
  '2.0.0': { released: '2015-08-13T07:19:43Z' },
  '2.1.0': { released: '2015-10-05T02:49:46Z' },
  '2.2.0': { released: '2015-11-17T01:43:52Z' },
  '2.3.0': { released: '2016-01-18T05:05:42Z' },
  '2.4.0': { released: '2016-02-29T20:57:25Z', lts: true },
  '2.5.0': { released: '2016-04-11T22:38:46Z' },
  '2.6.0': { released: '2016-06-08T22:18:36Z' },
  '2.7.0': { released: '2016-07-25T23:06:06Z' },
  '2.8.0': { released: '2016-09-09T00:12:15Z', lts: true },
  '2.11.0': { released: '2017-01-25T18:51:19Z' },
  '2.12.0': { released: '2017-03-15T22:45:48Z', lts: true },
  '2.13.0': { released: '2017-04-27T22:20:36Z' },
  '2.14.0': { released: '2017-09-14T10:46:55Z' },
  '2.16.0': { released: '2017-10-29T14:04:56Z', lts: true },
  '2.17.0': { released: '2017-12-04T20:53:38Z' },
  '2.18.0': { released: '2018-01-08T20:23:58Z', lts: true },
  '3.0.0': { released: '2018-02-14T04:47:04Z' },
  '3.1.0': { released: '2018-04-17T02:04:20Z' },
  '3.2.0': { released: '2018-06-11T19:58:29Z' },
  '3.3.0': { released: '2018-07-16T20:48:10Z' },
  '3.4.0': { released: '2018-08-28T04:01:37Z', lts: true },
  '3.5.0': { released: '2018-10-09T04:49:44Z' },
  '3.6.0': { released: '2018-12-07T00:58:47Z' },
  '3.8.0': { released: '2019-02-18T23:17:56Z', lts: true },
  '3.9.0': { released: '2019-04-02T14:21:58Z' },
  '3.11.0': { released: '2019-06-25T04:09:05Z' },
  '3.12.0': { released: '2019-08-06T01:26:51Z', lts: true },
  '3.13.0': { released: '2019-09-20T03:07:16Z' },
  '3.15.0': { released: '2019-12-10T04:46:10Z' },
  '3.16.0': { released: '2020-01-20T22:26:24Z', lts: true },
  '3.21.0': { released: '2020-08-24T18:03:27Z' },
  '3.22.0': { released: '2020-10-05T19:31:40Z' },
  '3.24.0': { released: '2020-12-28T18:58:33Z', lts: true },
  '3.25.0': { released: '2021-02-08T22:27:45Z' },
  '3.26.0': { released: '2021-03-22T22:49:38Z' },
  '3.27.0': { released: '2021-05-03T15:51:32Z' },
  '3.28.0': { released: '2021-08-10T00:57:32Z', lts: true },
  '4.0.0': { released: '2021-11-15T23:26:48Z' },
  '4.1.0': { released: '2021-12-28T21:52:25Z' },
  '4.3.0': { released: '2022-03-21T17:56:01Z' },
  '4.4.0': { released: '2022-05-03T02:44:57Z', lts: true },
  '4.5.0': { released: '2022-06-13T15:50:56Z' },
  '4.6.0': { released: '2022-07-25T17:55:57Z' },
  '4.7.0': { released: '2022-09-06T20:18:28Z' },
  '4.10.0': { released: '2023-01-12T20:37:24Z' },
  '4.12.0': { released: '2023-04-03T18:17:52Z', lts: true },
  '5.0.0': { released: '2023-05-15T14:39:36Z' },
  '5.3.0': { released: '2023-09-18T15:35:09Z' },
  '5.4.0': { released: '2023-10-30T18:39:06Z', lts: true },
  '5.5.0': { released: '2023-12-11T21:31:45Z' },
  '5.9.0': { released: '2024-06-04T20:21:03Z' },
  '5.10.0': { released: '2024-07-08T15:31:21Z' },
  '6.0.0': { released: '2024-11-12T02:29:25Z' },
  '6.3.0': { released: '2025-03-17T19:32:04Z' },
  '6.5.0': { released: '2025-06-09T18:45:31Z' },
  '6.8.0': { released: '2025-10-13T19:40:44Z', lts: true },
  '6.10.0': { released: '2026-01-06T18:31:53Z' },
  '7.0.0': { released: '2027-01-01T00:00:00Z' },
};

export const VERSIONS = Object.entries(DATE_FOR_VERSION).map(([id, versionInfo]) => ({
  id,
  lts: false, // Default to false if not specified
  ...versionInfo,
}));

export function getDateForVersion(v: string): string {
  const versionInfo = VERSIONS.find((version) => version.id === v);
  return versionInfo?.released ?? '';
}

