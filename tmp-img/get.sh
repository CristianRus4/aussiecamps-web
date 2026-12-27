#!/bin/bash
# Downloads the candidate hero photos from Wikimedia Commons: full (1920 px) to ~/Developer/Webs/d28-towns/full, small (640 px) to tmp-img/small
cd "$(dirname "$0")"; full=~/Developer/Webs/d28-towns/full; mkdir -p "$full" small; n=0
while IFS=$'\t' read -r slug file; do n=$((n+1)); id=$(printf %02d $n)
  enc=$(python3 -c 'import sys,urllib.parse;print(urllib.parse.quote(sys.argv[1].replace(" ","_")))' "$file")
  [ -s "$full/$id.jpg" ] || { curl -sSL --retry 4 --retry-delay 8 -A "hero-photo-fetch/1.0" -o "$full/$id.jpg" "https://commons.wikimedia.org/wiki/Special:FilePath/$enc?width=1920"; sleep 2; }
  file "$full/$id.jpg" | grep -q JPEG && sips -Z 640 "$full/$id.jpg" --out "small/$id.jpg" >/dev/null || echo "FAILED $id $file"
done < cand.tsv
ls small | wc -l
