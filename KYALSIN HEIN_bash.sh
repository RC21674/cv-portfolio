#!/bin/bash

echo "Number of div tags:"
grep -o "<div" cv.html | wc -l

echo "Number of image tags:"
grep -o "<img" cv.html | wc -l

echo "Number of links:"
grep -o "<a" cv.html | wc -l

echo "Number of heading tags:"
grep -Eo "<h[1-6]" cv.html | wc -l