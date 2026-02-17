interface VersionInfo {
  id: string;
  released: string;
  lts?: boolean;
}

export interface Version {
  id: string;
  released: Date;
  lts: boolean;
}

const VERSIONS_DATA = [
  { id: '1.7.0', released: '2014-10-23T20:38:07Z' },
  { id: '1.8.0', released: '2014-10-28T04:17:18Z' },
  { id: '1.9.0', released: '2014-12-09T22:46:58Z' },
  { id: '1.11.0', released: '2015-03-28T20:14:21Z' },
  { id: '1.12.0', released: '2015-05-14T04:55:10Z' },
  { id: '1.13.0', released: '2015-06-16T18:56:37Z' },
  { id: '2.0.0', released: '2015-08-13T07:19:43Z' },
  { id: '2.1.0', released: '2015-10-05T02:49:46Z' },
  { id: '2.2.0', released: '2015-11-17T01:43:52Z' },
  { id: '2.3.0', released: '2016-01-18T05:05:42Z' },
  { id: '2.4.0', released: '2016-02-29T20:57:25Z', lts: true },
  { id: '2.5.0', released: '2016-04-11T22:38:46Z' },
  { id: '2.6.0', released: '2016-06-08T22:18:36Z' },
  { id: '2.7.0', released: '2016-07-25T23:06:06Z' },
  { id: '2.8.0', released: '2016-09-09T00:12:15Z', lts: true },
  { id: '2.11.0', released: '2017-01-25T18:51:19Z' },
  { id: '2.12.0', released: '2017-03-15T22:45:48Z', lts: true },
  { id: '2.13.0', released: '2017-04-27T22:20:36Z' },
  { id: '2.14.0', released: '2017-09-14T10:46:55Z' },
  { id: '2.16.0', released: '2017-10-29T14:04:56Z', lts: true },
  { id: '2.17.0', released: '2017-12-04T20:53:38Z' },
  { id: '2.18.0', released: '2018-01-08T20:23:58Z', lts: true },
  { id: '3.0.0', released: '2018-02-14T04:47:04Z' },
  { id: '3.1.0', released: '2018-04-17T02:04:20Z' },
  { id: '3.2.0', released: '2018-06-11T19:58:29Z' },
  { id: '3.3.0', released: '2018-07-16T20:48:10Z' },
  { id: '3.4.0', released: '2018-08-28T04:01:37Z', lts: true },
  { id: '3.5.0', released: '2018-10-09T04:49:44Z' },
  { id: '3.6.0', released: '2018-12-07T00:58:47Z' },
  { id: '3.8.0', released: '2019-02-18T23:17:56Z', lts: true },
  { id: '3.9.0', released: '2019-04-02T14:21:58Z' },
  { id: '3.11.0', released: '2019-06-25T04:09:05Z' },
  { id: '3.12.0', released: '2019-08-06T01:26:51Z', lts: true },
  { id: '3.13.0', released: '2019-09-20T03:07:16Z' },
  { id: '3.15.0', released: '2019-12-10T04:46:10Z' },
  { id: '3.16.0', released: '2020-01-20T22:26:24Z', lts: true },
  { id: '3.21.0', released: '2020-08-24T18:03:27Z' },
  { id: '3.22.0', released: '2020-10-05T19:31:40Z' },
  { id: '3.24.0', released: '2020-12-28T18:58:33Z', lts: true },
  { id: '3.25.0', released: '2021-02-08T22:27:45Z' },
  { id: '3.26.0', released: '2021-03-22T22:49:38Z' },
  { id: '3.27.0', released: '2021-05-03T15:51:32Z' },
  { id: '3.28.0', released: '2021-08-10T00:57:32Z', lts: true },
  { id: '4.0.0', released: '2021-11-15T23:26:48Z' },
  { id: '4.1.0', released: '2021-12-28T21:52:25Z' },
  { id: '4.3.0', released: '2022-03-21T17:56:01Z' },
  { id: '4.4.0', released: '2022-05-03T02:44:57Z', lts: true },
  { id: '4.5.0', released: '2022-06-13T15:50:56Z' },
  { id: '4.6.0', released: '2022-07-25T17:55:57Z' },
  { id: '4.7.0', released: '2022-09-06T20:18:28Z' },
  { id: '4.10.0', released: '2023-01-12T20:37:24Z' },
  { id: '4.12.0', released: '2023-04-03T18:17:52Z', lts: true },
  { id: '5.0.0', released: '2023-05-15T14:39:36Z' },
  { id: '5.3.0', released: '2023-09-18T15:35:09Z' },
  { id: '5.4.0', released: '2023-10-30T18:39:06Z', lts: true },
  { id: '5.5.0', released: '2023-12-11T21:31:45Z' },
  { id: '5.9.0', released: '2024-06-04T20:21:03Z' },
  { id: '5.10.0', released: '2024-07-08T15:31:21Z' },
  { id: '6.0.0', released: '2024-11-12T02:29:25Z' },
  { id: '6.3.0', released: '2025-03-17T19:32:04Z' },
  { id: '6.5.0', released: '2025-06-09T18:45:31Z' },
  { id: '6.8.0', released: '2025-10-13T19:40:44Z', lts: true },
  { id: '6.10.0', released: '2026-01-06T18:31:53Z' },
  { id: '7.0.0', released: '2027-01-01T00:00:00Z' },
];

const NON_VERSIONS_DATA = [
  { id: 'Glimmer Internals', released: '1969-02-01T19:31:40Z' },
  { id: 'Upcoming Features', released: '1969-02-01T19:31:40Z' },
];

function makeVersion(versionData: VersionInfo): Version {
  return {
    id: versionData.id,
    lts: Boolean(versionData.lts),
    released: new Date(versionData.released),
  };
}

export const VERSIONS: Version[] = VERSIONS_DATA.map((vd) => {
  return makeVersion(vd);
});
export const NON_VERSIONS: Version[] = NON_VERSIONS_DATA.map((vd) => {
  return makeVersion(vd);
});

// TODO: Eliminate this and use the objects
// Works with both real and fake versions
export function getDateForVersion(v: string): Date {
  let found = VERSIONS.find((version) => version.id === v);
  if (!found) {
    found = NON_VERSIONS.find((version) => version.id === v);
  }
  return found!.released;
}
