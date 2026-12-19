# Updating the upstream version

dvb-WarpTune ships inside dvb-WarpPool's release image, `git.warppool.org/dvb-projekt/dvb-warppool` (the `dvb-warppool-tune` binary with the WarpTune page embedded), published to the Forgejo container registry of the main repository for every release. The package runs that image unmodified, pinned by tag and manifest-list digest in `images.warptune.source.dockerTag` in `startos/manifest/index.ts`. WarpTune and the pool always share a version number.

## Determining the upstream version

The latest release (pre-releases excluded) on the main repository:

```sh
curl -s 'https://git.warppool.org/api/v1/repos/dvb-projekt/dvb-WarpPool/releases/latest' | jq -r '.tag_name'
```

The tag carries a leading `v` (`v1.58.0`); the image tag does not (`1.58.0`).

## Applying the bump

1. Get the manifest-list digest of the new tag and confirm it lists both `linux/amd64` and `linux/arm64`:

   ```sh
   docker buildx imagetools inspect git.warppool.org/dvb-projekt/dvb-warppool:<version>
   ```

2. Set `dockerTag` to `git.warppool.org/dvb-projekt/dvb-warppool:<version>@sha256:<digest>`, using the `Digest:` line of that output (the index), not a per-platform manifest. It is the same digest as in the pool's package for that release.
3. Move the current `startos/versions/current.ts` to `startos/versions/v<old>_<rev>.ts`, add it to `other` in `startos/versions/index.ts`, and set the upstream part of `version` in `current.ts` to `<version>` with revision `0`.
4. Write the release notes in `current.ts` in English and in every language of `startos/i18n/dictionaries/translations.ts`. Take the WarpTune part of the upstream release notes; leave out what concerns only the pool.
5. If the release changes WarpTune's settings file or a flag the package passes (see "What the package relies on in WarpTune" in `AGENTS.md`), write the migration and update `README.md`.
6. Build and test: `npx tsc --noEmit`, `make`, then install on a StartOS server.
