/*
 * This script is used to generate the JSON files for the API.
 * It traverses the files in the `content` directory and builds JSON files in the
 * `public/api` directory.  For every markdown file, it will create a JSON file in
 * the `public/api/deprecation` directory in the JSON:API format.
 *
 * The markdown files have YAML front matter that is used to populate some of the
 * JSON attributes.  The JSON attributes are mapped for title, until, since, and
 * displayId. The markdown content of the file should be added to the JSON with
 * an attribute with the name `content`.  The project attribute comes from the
 * directory. The id comes from the base filename, for example:
 *
 * - Original markdown file: ./content/my-project/v1/one-thing.md
 * - JSON:API file: ./public/api/deprecation/one-thing.json
 * - JSON:
 * {
 *   "data": {
 *     "id": "one-thing",
 *     "type": "deprecation",
 *     "attributes": {
 *       "project": "my-project",
 *       "content": ... markdown ...,
 *       ... other fields from frontmatter (since, until, etc) ...
 *     }
 *   }
 * }
 *
 * NOTE: The filename uses only the top-level directory ("my-project") and the
 * md base filename ("one"), but does NOT use the middle part ("v1").
 */

import * as fs from 'fs/promises';
import * as path from 'path';
import matter from 'gray-matter';
import semver from 'semver';
import { intro, outro, tasks } from '@clack/prompts';

const INPUT_DIR = './content';
const JSON_OUTPUT_DIR = './public/api';
const DEPRECATION_OUTPUT_SUBDIR = 'deprecation';
const TYPE_NAME = 'deprecation';

const allData: any[] = [];

interface FrontMatter {
  title: string;
  until?: string;
  since?: string;
  displayId?: string;
}

function fixVersionString(version?: string | null) {
  if (!version) {
    return version;
  }
  const fixed = semver.valid(semver.coerce(version));
  if (!fixed) {
    return version;
  }
  return fixed;
}

async function traverseAndProcessDeprecations(dirPath: string) {
  const entries = await fs.readdir(dirPath, { withFileTypes: true });

  for (const entry of entries) {
    const fullPath = path.join(dirPath, entry.name);
    if (entry.isDirectory()) {
      await traverseAndProcessDeprecations(fullPath);
    } else if (entry.isFile() && entry.name.endsWith('.md')) {
      await processDeprecationMdFile(fullPath);
    }
  }
}

async function processDeprecationMdFile(filePath: string) {
  const fileContent = await fs.readFile(filePath, 'utf-8');
  const { data, content: rawMD } = matter(fileContent);

  const frontMatter = data as FrontMatter;
  const content = rawMD.trim();

  // Generate ID from file path
  const relativePath = path.relative(INPUT_DIR, filePath);
  const pathParts = relativePath.split(path.sep);
  const projectNamePart = pathParts[0];
  const fileName = pathParts[pathParts.length - 1].replace(/\.md$/, '');
  const id = fileName;

  const jsonApiObject = {
    data: {
      id: id,
      type: TYPE_NAME,
      attributes: {
        title: frontMatter.title,
        until: fixVersionString(frontMatter.until),
        since: fixVersionString(frontMatter.since),
        displayId: frontMatter.displayId || null,
        project: projectNamePart,
        content: content,
      },
    },
  };

  allData.push(jsonApiObject.data);

  const outputDirPath = path.join(JSON_OUTPUT_DIR, DEPRECATION_OUTPUT_SUBDIR);
  await fs.mkdir(outputDirPath, { recursive: true });

  const outputFilePath = path.join(outputDirPath, `${id}.json`);
  await fs.writeFile(
    outputFilePath,
    JSON.stringify(jsonApiObject, null, 2),
    'utf-8',
  );

  //console.log(`Generated: ${outputFilePath}`);
}

async function buildComboFile<T>(data: T[], filename: string) {
  const comboJsonApiObject = {
    data: data,
  };

  await fs.writeFile(
    filename,
    JSON.stringify(comboJsonApiObject, null, 2),
    'utf-8',
  );
}

async function main() {
  intro(`Building JSON:API data from markdown content`);

  await tasks([
    {
      title: 'Creating deprecations JSON',
      task: async () => {
        await traverseAndProcessDeprecations(INPUT_DIR);
        return `Created ${allData.length} deprecation JSON files`;
      },
    },
    {
      title: 'Creating combo',
      task: async () => {
        await buildComboFile(
          allData,
          path.join(JSON_OUTPUT_DIR, 'deprecation.json'),
        );
        return 'Created combined deprecations file';
      },
    },
  ]);

  outro(`JSON:API data created: ${JSON_OUTPUT_DIR}`);
}

main().catch((error) => console.error('Error generating API data:', error));
