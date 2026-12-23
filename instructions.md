# dvb-WarpTune

On a fresh install, WarpTune is in **dry run**: it watches your miners and keeps a journal without writing to them. Switch a miner live on its card to start regulating it. An ordinary restart keeps your live settings.

## Documentation

- [WarpTune manual](https://docs.warppool.org/warptune-guide.html) ([source](https://git.warppool.org/dvb-projekt/dvb-WarpPool/src/branch/main/docs/manual-src/warptune-manual-en.html)) — the operator's manual: miner cards, modes, schedules, energy mode and moving between installs

## First steps

1. Run the task **Create Page Password**. It shows a username and a random password. Save the password; it is shown only once.
2. Start dvb-WarpTune and open the **WarpTune Page** from the service's **Interfaces** page. Your browser asks for the username and the password from step 1.
3. Open **Add miners**. Type your home network into the network field (for example `192.168.1.0/24`) and press **Search the network**, or enter a miner's IP address. Add the miners you want. They start in dry run.
4. Watch for a while. The journal on each card shows what WarpTune would do. When you are satisfied, switch a miner live on its card: **Write to this miner (live)**.

## Only one WarpTune per miner

Never let two WarpTunes regulate the same miner: they would work against each other. If WarpTune Desktop or the WarpTune app on an Umbrel already regulates your miners, switch it off **before** you switch a miner live here:

1. In the other WarpTune, open the page **Move** and press **Create export file**.
2. There, press **Switch regulation off here** (if that WarpTune was started with the `--live` option, stop it instead).
3. Here, open the page **Move**, press **Choose export file**, read the summary and press **Apply**.
4. Enter the tokens again if the summary names any. Then switch the miners live on their cards.

Settings, miners, journal, calibrations and hand points are carried over in the file. After an import every miner is in dry run. On miners with WarpAxe firmware, the miner's card warns you while another WarpTune still regulates it; with other firmware WarpTune cannot tell, so check the other WarpTune yourself.

## The page password

StartOS puts no login in front of a service's page, so WarpTune asks for a password itself. Whoever has it can switch miners live.

- The username is `warptune`. Only the password is checked.
- **Reset Page Password** replaces the password with a new random one; the old one stops working at once. WarpTune keeps running.
- Your browser remembers the password until you close the browser. There is no sign-out button.

## Working with dvb-WarpPool

If dvb-WarpPool is installed on this server when you install dvb-WarpTune, the two are coupled automatically. WarpTune then reads the pool's share and reject counts for each miner, and the electricity price and solar surplus set up in the pool, which **energy mode** needs. To use it, choose **Energy** as the mode on a miner's card; nothing else has to be switched on. Without the coupling, WarpTune judges by the miners' own share counters, whichever pool they mine on.

The action **Pool Coupling** switches this on or off, for example if you install the pool later. With the coupling on, the package fills in the pool address on the page and keeps it up to date; with it off, you can enter the address of a pool on another machine under **Add miners**.

To show WarpTune on the **Devices** page of a dvb-WarpPool, enter the address of the **Snapshot (read-only)** interface (see the **Interfaces** page) in that pool under **Admin → Profile**.

## Actions

- **Create Page Password / Reset Page Password**: create the password for the WarpTune page or replace it with a new random one.
- **Pool Coupling**: use the dvb-WarpPool service on this server, or not. WarpTune restarts.
- **Set Time Zone**: sets the service's own clock (default UTC). A schedule does not need it: the line under a schedule names its time zone and, while the service's clock is in UTC, takes your browser's the next time you save a schedule. WarpTune restarts.

During a restart every live miner is set back to its hand point (the operating point you set on the miner yourself) for a moment and is regulated again afterwards.

## What is different on StartOS

The manual describes WarpTune for every platform. On StartOS these points differ:

| In the manual | On StartOS |
| --- | --- |
| WarpTune finds the miners on your network by itself | Enter your network or a miner's IP address under **Add miners**. Miners' `.local` names do not work. |
| The page opens only on the computer WarpTune runs on | The page opens from any browser on your network and asks for the page password. |
| Starting, stopping, updating and uninstalling WarpTune | Done by StartOS. |
| Times of a schedule are read in the system clock's zone unless one is set | The line under a schedule names the zone and, while the service's clock is in UTC, takes your browser's the next time you save a schedule. The action **Set Time Zone** only sets the service's own clock; a zone set on the page wins over it. |

## After a restore

- If **Create Page Password** appears, run it before starting WarpTune.
- Start dvb-WarpTune if StartOS has left it stopped. **Every miner is in dry run**, whatever state it was in at the time of the backup. Another WarpTune may regulate your miners by now, so WarpTune writes to no miner until you switch it live on its card again.
- Before you do that, make sure no other WarpTune regulates that miner (see "Only one WarpTune per miner").
- Open the page again from the **Interfaces** page (StartOS may assign it a new port) and sign in with the password from the backup or the one you just created.
