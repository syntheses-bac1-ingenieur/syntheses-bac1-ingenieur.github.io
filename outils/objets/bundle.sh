cd "$(dirname "$0")" && npx esbuild index.js --bundle --minify --format=esm --target=es2020 --outfile=../../assets/objets.js 2>&1 | tail -3 && gzip -c ../../assets/objets.js | wc -c
