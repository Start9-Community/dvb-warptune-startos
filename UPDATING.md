# Updating the upstream version

dvb-WarpTune ships inside dvb-WarpPool's release image, `git.warppool.org/dvb-projekt/dvb-warppool` (the `dvb-warppool-tune` binary with the WarpTune page embedded), published to the Forgejo container registry of the main repository for every release. The package runs that image unmodified, pinned by tag and manifest-list digest in `images.warptune.source.dockerTag` in `startos/manifest/index.ts`. WarpTune and the pool always share a version number.

## Determining the upstream version

The latest release (pre-releases excluded) on the main repository:

```sh
curl -s 'https://git.warppool.org/api/v1/repos/dvb-projekt/dvb-WarpPool/releases/latest' | jq -r '.tag_name'
```

The release tag carries a leading `v`; the image tag does not.

## Applying the bump

1. Get the manifest-list digest of the new tag and confirm it lists both `linux/amd64` and `linux/arm64`:

   ```sh
   docker buildx imagetools inspect git.warppool.org/dvb-projekt/dvb-warppool:<version>
   ```

2. Set `dockerTag` to `git.warppool.org/dvb-projekt/dvb-warppool:<version>@sha256:<digest>`, using the `Digest:` line of that output (the index), not a per-platform manifest. It is the same digest as in the pool's package for that release.
3. If the release changes WarpTune's settings file or one of the `DVB_WARPTUNE_*` variables set in `startos/main.ts`, adapt the package to it. The full list is `dvb-warppool-tune desktop --help` in the new image.
