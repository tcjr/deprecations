/*
This script is used to generate the JSON files for the API.
It traverses the files in the `content` directory and builds JSON files in the
`public/api` directory.  For every markdown file, it will create a JSON file in
the `public/api/deprecation` directory in the JSON:API format.

The markdown files have YAML front matter that is used to populate some of the
JSON attributes.  The JSON attributes are mapped for title, until, since, and 
displayId. The markdown content of the file should be added to the JSON with
an attribute with the name `content`

Every JSON object should have an id that is built from the original markdown
filename. For example,

- Original markdown file: ./content/my-project/v1/one.md
- JSON:API file: ./public/api/deprecation/my-project-one.json

Note how the filename uses only the top-level directory (my-project) and the
md base filename (one), but does NOT use the middle part (v1).

There is also one special case: if the top level directory is exactly "ember",
then it should be excluded from the filename and id.  Examples:
  content/anything/v99/foo.md -> anything-foo
  content/ember-cli/v4/foo.md -> ember-cli-foo
  content/ember/v4/foo.md -> foo
*/

import * as fs from 'fs/promises';
import * as path from 'path';
import matter from 'gray-matter';
import semver from 'semver';

const INPUT_DIR = './content';
const JSON_OUTPUT_DIR = './public/api';
const DEPRECATION_OUTPUT_SUBDIR = 'deprecation';
const TYPE_NAME = 'deprecation';
const SPECIAL_DEFAULT_PROJECT_NAME = 'ember';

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

async function traverseAndProcess(dirPath: string) {
  const entries = await fs.readdir(dirPath, { withFileTypes: true });

  for (const entry of entries) {
    const fullPath = path.join(dirPath, entry.name);
    if (entry.isDirectory()) {
      await traverseAndProcess(fullPath);
    } else if (entry.isFile() && entry.name.endsWith('.md')) {
      await processMarkdownFile(fullPath);
    }
  }
}

async function processMarkdownFile(filePath: string) {
  const fileContent = await fs.readFile(filePath, 'utf-8');
  const { data, content: rawMD } = matter(fileContent);

  const frontMatter = data as FrontMatter;
  const content = rawMD.trim();

  // Generate ID from file path:
  //  content/anything/v99/foo.md -> anything-foo
  //  content/ember-cli/v4/foo.md -> ember-cli-foo
  //  content/ember/v4/foo.md -> foo
  const relativePath = path.relative(INPUT_DIR, filePath);
  const pathParts = relativePath.split(path.sep);
  const projectNamePart = pathParts[0];
  const fileName = pathParts[pathParts.length - 1].replace(/\.md$/, '');
  const id =
    projectNamePart === SPECIAL_DEFAULT_PROJECT_NAME
      ? fileName
      : `${projectNamePart}-${fileName}`;

  const jsonApiObject = {
    data: {
      id: id,
      type: TYPE_NAME,
      attributes: {
        title: frontMatter.title,
        until: fixVersionString(frontMatter.until),
        since: fixVersionString(frontMatter.since),
        displayId: frontMatter.displayId || null,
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

  console.log(`Generated: ${outputFilePath}`);
}

async function main() {
  await traverseAndProcess(INPUT_DIR);

  const allJsonApiObject = {
    data: allData,
  };

  const outputFilePath = path.join(JSON_OUTPUT_DIR, 'deprecation.json');
  await fs.writeFile(
    outputFilePath,
    JSON.stringify(allJsonApiObject, null, 2),
    'utf-8',
  );
  console.log(`Generated: ${outputFilePath}`);
}

main()
  .then(() => console.log('API data generation complete.'))
  .catch((error) => console.error('Error generating API data:', error));
