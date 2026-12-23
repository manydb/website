# manydb landing page

Next.js (static export) and Tailwind v4. The app's own web UI is a separate repository, [manydb/web](https://github.com/manydb/web).

```sh
npm install
npm run dev        # http://localhost:3100
npm run build      # static files in out/
```

For the public site, build with its address: `SITE_URL=https://example.com npm run build`. The canonical address, the
preview picture of shared links and the sitemap need it, and are left out without it. The picture is `public/img/preview.png`
(1200 × 630): the top of the page at that size, without the phone.

## Clips

`public/video/*.mp4` are recordings of the real web UI against the docs demo databases, with posters beside them.
Re-record them after a UI change:

```sh
# from the folder that holds engine/, docs/ and website/ side by side
(cd engine && make up && make web build)
docs/tools/seed.sh
(cd docs/tools && npm install && npx playwright install ffmpeg)
website/scripts/record.sh                           # or: website/scripts/record.sh edit query
```

`record.sh` needs `ffmpeg` and `cwebp` on the PATH. The flows themselves are in `scripts/record-web.mjs` and
`scripts/record-phone.mjs`.

`public/img/feature-*.webp` are cuts of the web UI of manydb 0.2.2 on the docs' shop database, at twice the size they are
shown at.

Engine logos in `public/logos` are from [Simple Icons](https://simpleicons.org) (CC0), except Greenplum and Vertica, which
are the app's own (`src/components/shell/Logo.tsx` in manydb/web).
