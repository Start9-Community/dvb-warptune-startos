import { setupManifest } from '@start9labs/start-sdk'
import { long, short } from './i18n'

export const manifest = setupManifest({
  id: 'dvb-warptune',
  title: 'dvb-WarpTune',
  license: 'AGPL-3.0',
  packageRepo: 'https://git.warppool.org/dvb-projekt/dvb-WarpPool',
  upstreamRepo: 'https://git.warppool.org/dvb-projekt/dvb-WarpPool',
  marketingUrl: 'https://warppool.org',
  donationUrl: 'https://warppool.org/donate/',
  description: { short, long },
  volumes: ['main'],
  images: {
    // The pool's image: it ships the dvb-warppool-tune binary with the
    // WarpTune page embedded. The tag follows the WarpPool release, see AGENTS.md.
    warptune: {
      source: {
        dockerTag: 'git.warppool.org/dvb-projekt/dvb-warppool:1.56.0',
      },
      arch: ['x86_64', 'aarch64'],
      emulateMissing: false,
    },
  },
})
