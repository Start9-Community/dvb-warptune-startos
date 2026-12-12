/** The page and its API, behind WarpTune's own page password. */
export const uiPort = 8767
/** GET /snapshot, /healthz, /version; POST /calib/… only with the control token. */
export const snapshotPort = 8766

/** The `main` volume inside WarpTune's subcontainer. */
export const volumeMountpoint = '/warptune'
/** Everything WarpTune itself writes: config, tokens, journal, hand points. */
export const configDir = `${volumeMountpoint}/config`
export const configPath = `${configDir}/warptune.toml`
/** One line, `sha256:<hex>` of the page password; written by the package only. */
export const pageAuthSubpath = 'page-auth'
export const pageAuthPath = `${volumeMountpoint}/${pageAuthSubpath}`
/** Present after a restore until WarpTune has switched every miner to dry run. */
export const dryMarkerSubpath = 'dry-after-restore'
export const dryMarkerPath = `${volumeMountpoint}/${dryMarkerSubpath}`

/** The name the browser's password prompt is given; WarpTune checks the password only. */
export const pageUser = 'warptune'

/**
 * The dvb-WarpPool package (packaging/startos): its id, its host and the
 * port of its GET-only API. Keep in step with that package's
 * `startos/utils.ts` and `startos/interfaces.ts`.
 */
export const poolPackageId = 'dvb-warppool'
export const poolHostId = 'main'
export const poolApiPort = 18339
