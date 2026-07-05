#!/bin/bash

echo "===== NEW COMMENT COUNTER REPORT =====" > KYALSIN HEIN_bash_report.txt

count_html=$(grep -ro "// new:" *.html 2>/dev/null | wc -l)
count_css=$(grep -ro "/\* new:" *.css 2>/dev/null | wc -l)
count_js=$(grep -ro "// new:" *.js 2>/dev/null | wc -l)

echo "HTML new comments: $count_html" | tee -a KYALSIN HEIN_bash_report.txt
echo "CSS new comments: $count_css" | tee -a KYALSIN HEIN_bash_report.txt
echo "JS new comments: $count_js" | tee -a KYALSIN HEIN_bash_report.txt

total=$((count_html + count_css + count_js))

echo "----------------------------------" | tee -a KYALSIN HEIN_bash_report.txt
echo "TOTAL NEW COMMENTS: $total" | tee -a KYALSIN HEIN_bash_report.txt

echo "Report saved to KYALSIN HEIN_bash_report.txt"