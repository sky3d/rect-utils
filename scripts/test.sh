#!/bin/bash

# Run all test files
for file in tests/*.test.ts; do
  echo "Running $file..."
  npx tsx --test "$file"
done
