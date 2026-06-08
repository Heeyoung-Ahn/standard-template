#!/usr/bin/env bash
# Example shell guard. Source or adapt this in local shells only after review.
# Usage:
#   harness_guard "rm -rf build"
#   eval "$(harness_guard 'python -m unittest' >/dev/null && echo 'python -m unittest')"

harness_guard() {
  local cmd="$*"
  python tools/harness_cli.py guard --command "$cmd"
}
