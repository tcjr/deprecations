#!/usr/bin/env bash

SCRIPT_DIR=$( cd -- "$( dirname -- "${BASH_SOURCE[0]}" )" &> /dev/null && pwd )
LOCAL_CONTENT_DIR="$SCRIPT_DIR/../content"
REMOTE_CONTENT_DIR="$SCRIPT_DIR/../../../open-source/deprecation-app/content"

rm -r $LOCAL_CONTENT_DIR
cp -R $REMOTE_CONTENT_DIR $LOCAL_CONTENT_DIR
