import { setupManifest } from '@start9labs/start-sdk'
import { long, short } from './i18n'

export const manifest = setupManifest({
  id: 'dvb-warptune',
  title: 'dvb-WarpTune',
  license: 'AGPL-3.0',
  packageRepo: 'https://github.com/Start9-Community/dvb-warptune-startos',
  upstreamRepo: 'https://git.warppool.org/dvb-projekt/dvb-WarpPool',
  marketingUrl: 'https://warppool.org',
  donationUrl: 'https://warppool.org/donate/',
  description: { short, long },
  volumes: ['main'],
  images: {
    // The pool's image: it ships the dvb-warppool-tune binary with the
    // WarpTune page embedded. Tag and digest follow the WarpPool release,
    // see UPDATING.md.
    warptune: {
      source: {
        dockerTag:
          'git.warppool.org/dvb-projekt/dvb-warppool:1.58.0@sha256:2699ad9a22df1282565e16785bdfc2a8729f6c15c457b43e6fb6d0d8ccfb918f',
      },
      arch: ['x86_64', 'aarch64'],
      emulateMissing: false,
    },
  },
})
