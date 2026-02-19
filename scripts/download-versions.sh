#!/usr/bin/env bash

# This updates config/ember-versions.json from npm.
# The ember-versions.json file is used when building the API.
# It should be checked-in to source control.

SCRIPT_DIR=$( cd -- "$( dirname -- "${BASH_SOURCE[0]}" )" &> /dev/null && pwd )
OUTPUT_FILE="$SCRIPT_DIR/../config/ember-versions.json"
npm view ember-source time --json > $OUTPUT_FILE
