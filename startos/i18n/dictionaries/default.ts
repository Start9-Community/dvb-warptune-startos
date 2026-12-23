export const DEFAULT_LANG = 'en_US'

const dict = {
  // actions/pagePassword.ts
  'Reset Page Password': 0,
  'Create Page Password': 1,
  'Create the password the WarpTune page asks for, or replace it with a new random one. Whoever has it can switch miners live, so keep it to yourself.': 2,
  'The current page password stops working at once, and open WarpTune pages ask for the new one. WarpTune keeps running and regulating.': 3,
  'Could not create the page password': 4,
  'Page Password': 5,
  'Your browser asks for these when you open the WarpTune page. Save the password now: it is not shown again, but you can run this action again to get a new one.': 6,
  Username: 7,
  Password: 8,

  // actions/poolCoupling.ts
  'Use dvb-WarpPool on this server': 9,
  "Reads share and reject counts, electricity prices and solar surplus from the pool over the server's internal network.": 10,
  'Pool Coupling': 11,
  'Choose whether to use dvb-WarpPool on this server. WarpTune keeps the pool address while any active miner is in Energy mode or snapshot push is on.': 12,
  'Changing this setting restarts WarpTune and briefly interrupts regulation.': 13,

  // actions/timeZone.ts
  'Time Zone': 14,
  'The name of your time zone as in the IANA list, for example Europe/Berlin or America/New_York. The default is UTC.': 15,
  'Must be a time zone name such as Europe/Berlin': 16,
  'Set Time Zone': 17,
  'Sets the clock of the service, which is UTC by default. Schedules follow it only while no time zone is set on the WarpTune page; a zone set there takes precedence.': 18,
  'Unknown time zone name': 19,

  // init/setupTasks.ts
  'Create the password for the WarpTune page': 20,

  // interfaces.ts
  'WarpTune Page': 21,
  'Miner cards, journal, settings and the pages "Add miners" and "Move". Asks for the page password.': 22,
  'Snapshot (read-only)': 23,
  "What WarpTune sees and decides, as JSON over plain HTTP and without login, for the Devices page of a dvb-WarpPool. Commands on this port need WarpTune's control key.": 24,

  // main.ts
  'Starting dvb-WarpTune!': 25,
  'No page password yet. Run the action "Create Page Password".': 26,
  'Pool coupling is on, but dvb-WarpPool is not reachable on the internal network. WarpTune starts without it and restarts by itself once the pool is reachable.': 27,
  Regulator: 28,
  'WarpTune is running': 29,
  'WarpTune is not ready': 30,
  'The page is ready': 31,
  'The page is not ready': 32,
} as const

/**
 * Plumbing. DO NOT EDIT.
 */
export type I18nKey = keyof typeof dict
export type LangDict = Record<(typeof dict)[I18nKey], string>
export default dict
