# Dive Computer Simulator

**English** | [Français](README.fr.md)

Educational dive computer simulator. You steer a diver in the water column and watch, in real time and side by side, how different dive computers react: NDL, stops, ascent rate, alarms, tissue loading, gas consumption, oxygen toxicity.

User interface in English and French, metric or imperial units.

> [!WARNING]
> **Educational tool only. Never use it to plan or conduct a real dive.**
> Calculations are approximations and may differ significantly from those of a real dive computer. Always follow your training, your tables and your equipment manufacturer's instructions.
>
> **Instructors:** you remain responsible for your teaching. The simulator illustrates principles; it does not replace the manual of each student's real computer, nor your agency's procedures and tables. See [For instructors](#for-instructors) and [Terms of use](#terms-of-use).

## Simulated computers

| Model | Algorithm | Fidelity |
| --- | --- | --- |
| Aqualung i330R (Dive mode) | Bühlmann ZHL-16C + GF | Approximation (≈): the real device adds an undocumented margin (stops 2–3 min longer than GF 90/90 in field comparisons), not simulated |
| Aqualung i770R (Dive mode) | Pelagic Z+ | Approximation (≈): no-stop times fitted to the manual's table, stops and repetitive dives to the chamber tests of the i100 and the i300C (same algorithm) |
| Azoth Systems Odyssey (open circuit) | Bühlmann ZHL-16C + GF | Approximation (≈): first dive with the published parameters; the patented repetitive dive penalty (Standard by default) is unpublished, not simulated. Screen in French or English, following the interface language, like the device's language setting |
| SEAC Screen (SCUBA mode) | Bühlmann ZHL-16C + GF | Approximation (≈): public algorithm, GF of the 6 protection levels not published; GF high measured with the planner of a real Screen (85 to 60), GF low = GF high (verified at level 0 on real stops) |
| SEAC Tablet (SCUBA mode) | Bühlmann ZHL-16C + GF | Approximation (≈): same rules as the Screen, GF of the levels measured on a Screen (not on the Tablet) |
| Shearwater Perdix 2 (Nitrox, 3 GasNx and OC Tec modes) | Bühlmann ZHL-16C + GF | Public algorithm, published parameters |
| Shearwater Peregrine TX (Air / Nitrox and 3 GasNx modes) | Bühlmann ZHL-16C + GF | Public algorithm, published parameters |
| Shearwater Teric (OC Rec and OC Tec modes) | Bühlmann ZHL-16C + GF | Public algorithm, published parameters |
| Shearwater Perdix 3 (Air, Nitrox, 3 GasNx and OC Tec modes; Big, Standard and Tec layouts) | Bühlmann ZHL-16C + GF | Public algorithm, published parameters |
| Garmin Descent Mk3i (Single-Gas and Multi-Gas modes) | Bühlmann ZHL-16C + GF | Public algorithm, published parameters |
| Garmin Descent X30 (Single-Gas and Multi-Gas modes) | Bühlmann ZHL-16C + GF | Public algorithm, published parameters (level GF values taken from the Mk3: not in the X30 manual) |
| Garmin Descent X50i (Single-Gas and Multi-Gas modes) | Bühlmann ZHL-16C + GF | Public algorithm, published parameters (level GF values taken from the Mk3: not in the X50i manual) |
| Suunto D5 | Fused RGBM 2 | Approximation (≈) |
| Suunto EON Core (Air/Nitrox mode) | Fused RGBM 2 or Suunto Bühlmann 16 GF (ZHL-16C + GF) | Approximation (≈) for Fused RGBM 2, published parameters for Bühlmann 16 GF |
| Suunto Zoop Novo | Suunto RGBM | Approximation (≈) |
| Suunto Nautic (Single gas and Multigas modes) | Suunto Bühlmann 16 GF (ZHL-16C + GF) | Public algorithm, published parameters |
| Mares Puck Pro | Mares RGBM | Approximation (≈): the Quad Air's (same algorithm, not measured itself) |
| Mares Quad Ci | Bühlmann ZH-L16C + GF | Public algorithm, published parameters (R1, R2, T1, T2 interpolated) |
| Mares Quad 2 | Bühlmann ZH-L16C + GF | Public algorithm, published parameters (R1, R2, T1, T2 taken from the other Mares) |
| Mares Quad Air | Mares RGBM | Approximation (≈) fitted to chamber tests of the real computer |
| Mares Genius | Bühlmann ZH-L16C + GF | Public algorithm, published parameters (R2, T1, T2 interpolated) |
| Mares Sirius (AIR and NITROX modes) | Bühlmann ZH-L16C + GF | Public algorithm, published parameters (R1, R2, T1, T2 taken from the other Mares; the “improved” NDL calculation of firmware 1.10 is not documented) |
| Scubapro Galileo 2 (G2) | ZH-L16 ADT MB | Approximation (≈) fitted to chamber tests of the G2 and the Luna 2.0 and to the planners compared by divetable.info |
| Scubapro Galileo 3 (G3) | ZH-L16D ADT MB or ZH-L16C + GF | Approximation (≈): the G2 and Luna 2.0 calibration reused (not measured itself), the diver's GF on the Scubapro tissues |
| Scubapro Luna 2.0 AI | ZH-L16 ADT MB or ZH-L16C + GF | Approximation (≈) fitted to chamber tests of the Luna 2.0 with both algorithms (ZH-L16C + GF: undocumented variant) |
| Cressi DaVinci (Computer mode) | Bühlmann ZHL-16C + GF | Public algorithm, published parameters (C0 90/90, C1 35/85, C2 35/70) |
| Cressi Goa | Cressi RGBM | Approximation (≈) |
| Cressi Donatello | Cressi RGBM | Approximation (≈) |

Proprietary algorithms (RGBM, ZH-L16 ADT MB, Pelagic Z+) are unpublished: they are approximated from Bühlmann ZHL-16C (gradient factors, tissues off-gassing more slowly than they load, repetitive-dive penalties).

**Where the calibration values come from.** In order of preference:
- **chamber measurements of the real computers** by [Deeply Safe Labs](https://fr.deeplysafelabs.com/) (two 30-minute dives to 30 m 90 minutes apart, six 16-minute dives to 30 m 75 minutes apart): Scubapro G2 and Luna 2.0, Mares Quad Air, Aqua Lung i100 and i300C (Pelagic Z+, the i770R's algorithm); those of the Shearwater Perdix 2 and the Garmin Descent MK2 are used to check the Bühlmann models. The readings are in `scripts/dslData.ts` and `npm run dsl` replays them on the simulator's models;
- **planner comparisons** published by divetable.info ("Galileo G2 Version 2.0": no-stop times, ascent times and MB levels of the G2);
- the **no-stop time tables of the manuals** (`npm run calib`);
- failing that, an assumption, flagged as such.

For each model, the "Simulation details" dialog (Settings tab) gives its sources, the model used and the remaining gaps ("Algorithm calibration and sources" section). The Aqualung i330R states Bühlmann ZHL-16C + GF but departs from it in an undocumented way: it runs here with its published gradient factors, marked ≈. Likewise the Azoth Systems Odyssey adds an unpublished penalty to repetitive dives: its first dive is plain Bühlmann + GF, the following ones are not penalised here.

**Public algorithm does not mean identical values.** For the models marked "public algorithm" (✓), the simulator applies Bühlmann ZHL-16C with the gradient factors published by the manufacturer. The real device may still depart from it: rounding of stops and times, ascent rate assumed by the calculation, last stop depth, ceiling or 3 m stops, water density and surface pressure, definition of the NDL, undocumented safety margins, firmware updates. Stops differing by a few minutes are therefore normal. When a gap is observed and documented (as for the Aqualung i330R), the model is moved to ≈ with an explanation, and the change is recorded in the [change log](CHANGELOG.md). Displays and rules (alarms, stops, lockouts…) are inspired by each model's public user manual.

In the app, a notice is shown on every visit (educational use, approximated algorithms, no affiliation), and a ✓ / ≈ caption above each computer reminds you that it is an unofficial interpretation. In the Compare tab, the stop depth and time and the TTS of the ≈ computers are not shown during decompression (only "Stop required", with the unverified extrapolated estimate on hover) when only their no-deco limit is calibrated on published values; they are shown for the models whose stops are also fitted to chamber measurements (Scubapro, Mares Quad Air and Puck Pro, Aqualung i770R).

**The comparison of computers is for educational purposes.** It explains why computers do not give the same decompression (algorithm, gradient factors, conservatism, deep stops, penalties…), without being fully representative of reality: most algorithms are approximated and even a public algorithm may be applied differently by the real device. It must not be used to choose a computer, to judge a model or to plan a dive. The same goes for the dives imported from Subsurface, which are for replaying a profile, not for comparing decompression models.

> [!NOTE]
> **The displays are interpretations, not reproductions.** They are inspired by the listed models and may differ from them in many ways: layout, colours, fonts, texts, menus, behaviour, alarms, available settings or computed values. Only part of each device's modes and features is simulated, and manufacturers may update their products (firmware, display) without this simulator being updated. When in doubt, the official manual and the real device prevail.

## Getting started

Requirements: Node.js 18 or later.

```bash
npm install
npm run dev       # Vite development server
npm run build     # TypeScript check + production build in dist/
npm run preview   # serves the production build
```

Command-line analysis scripts:

```bash
npm run calib     # NDL tables by depth and GF (calibration)
npm run dsl       # replays the Deeply Safe Labs chamber tests and compares the stops
npm run scenario  # replays a dive profile on every computer
npm run stops     # checks each computer's behaviour at deco stops
```

To report a gap with a manual or contribute code, see [CONTRIBUTING.md](CONTRIBUTING.md).

## Offline and mobile

On a phone the page is laid out for the thumb: the header keeps the computer list and a ⋯ menu (help, MN90 tables, alert explanations, sounds, about, language) in place of the header buttons mentioned below; the depth buttons and the time speed sit in a bar under the water view, which a button enlarges; the Settings / Compare / Tissues / Logbook / Exercises panel can be enlarged (⤢, or drag its title) and shrinks by itself on a new alarm.

The app is an installable PWA that works fully offline: after the first visit, a service worker keeps every file
(code, 3D view, fonts, icons) in the device cache. On a phone, use "Add to home screen" (Android/Chrome) or
"Share → Add to Home Screen" (iOS/Safari); on a computer, the install icon of the address bar (Chrome, Edge) or File → Add to Dock (Safari on macOS). The welcome notice also has an "Install the app" button (Android and desktop Chrome/Edge: the browser prompt; iPhone/iPad: the steps to follow); it is hidden once the app is installed. Updates are
fetched in the background and applied at the next launch.

## Controls

- Tap or click (and drag) in the water, or use the mouse wheel, to go to a depth (at the last chosen speed; 9 m/min ascending and 18 m/min descending by default).
- Buttons showing the diving hand signals “go up” (thumb up) and “go down” (thumb down), or the arrow keys, to set the ascent or descent speed in 1 m/min steps; the “level off” sign (flat hand rocked from side to side) or `0` to hold depth.
- On a wide screen, drag the edges between the panes (water column, computer, side panel) and above the profile chart to resize them; a double-click goes back to the default size. The sizes are remembered.
- Pause and time speed (×1 to ×300) in the bar under the water column (or 3D view), always in view; on the keyboard, `+` / `−` to speed up or slow down time, `Space` to pause.
- **How to use it?** (next to the title; in the ⋯ menu on a phone) opens the **help**: the guided tour of the interface (also offered in the welcome notice), then one section per feature (controls and keyboard, computer, alerts, tabs, surface, gases, logbook and replay, drawn profile, Subsurface, exercises, MN90, 3D, phone). “About” keeps the simulated models, the terms of use, the legal notices and the contact.
- The computers' buttons can be clicked, with a long press when the model has one. On mouse hover, a tooltip shows each button's real function during the dive (from the manufacturer's manual) and what is not simulated; buttons with no simulated function are greyed out.

- 🔇 / 🔊 (in the header) turns the computers' alarm sounds on or off (off by default, the choice is remembered). Each model sounds as its manual describes: beeps (Mares, Scubapro, Cressi, Aqualung), tones and vibration (Garmin, Suunto), vibration only for the Perdix 2, the Perdix 3 and the Peregrine TX, beeps and / or vibration as set on the Teric. A vibration is played as a buzzing sound, shakes the computer on screen and, on phones that allow it (Android), really vibrates. Alarms that repeat until acknowledged stop when a button of the computer is pressed (SELECT on the Perdix 2, either button on the Peregrine TX, the Perdix 3 and the Teric). Each model's settings include its own switch (ALRM, All silent, Silent diving…).
- **Alerts**: each computer shows every alarm, warning and notification of its manual (text, colours, sounds, acknowledgement). Those set on the device (depth, time, NDL, CNS, tank pressure: reserve, half tank, turn pressure…) are under "Advanced settings › Alert settings", with the options and defaults of its manual. The advanced settings are sorted by theme: dive, algorithm and stops, alerts, sounds and vibration, display.
- 🎓 (in the header) **explains the alerts**: when an alarm goes off, a bubble next to the computer says what is happening and what to do: general training advice for the common alarms, and for **every alert of each model** its wording on screen, what triggers it on that device (thresholds, colours, sounds, lock, penalties, from its manual) and what to do there (acknowledgement, required action). The button switches between bubbles (default), bubbles + pause (the simulation stops on serious alerts: fast ascent, missed stop, high ppO₂, lock, out of gas) and off. An accelerated time goes back to ×1 when an alert is explained, to leave time to react. On a phone, the alert first shows as a one-line banner under the computer, so the water column and its controls stay usable; "Why?" opens the bubble and pauses while it is read. Each alert is explained once per dive, never during an exercise; "Don't explain this alert again" mutes one until the explanations are turned off and on again. **Debrief**: the alerts of the shown computer are marked on the dive profile (during the dive, and for each logbook dive), coloured by severity; hovering one shows its time, depth and name, clicking it opens its explanation (for a logbook dive, its recap at that alert).
- **Dive recap**: when a dive is closed, a dialog sums it up on a printable sheet: key figures (with the surface interval and a link to the previous dive), key points (fast ascent, missed stops, ceiling broken, safety stop, reserve…), the profile with the numbered alerts, the saturation over the dive (SurfGF and GF99 of the simulated diver), the 16 compartments at the end, **each alert with the computer's display at that moment** and its explanation, and the dive in the MN90 tables. Each logbook dive can be given a name (✎ button of the Name column), shown in its recap, its replay and the export. The dive is paused while it is read; it can be turned off, and reopened from the logbook (button at the end of each row), from one dive to the previous or next one. The **logbook is saved in the browser** (IndexedDB). **Export all** (Settings and Logbook tabs) saves to a JSON file the logbook, the configuration (computer shown, settings of every computer, dive parameters, display, language, floating gauge) and the passed exercises; **Import…** lets you tick what to take from such a file in another browser or on another computer: dives are added (those already there are skipped; imported displays are cleaned of any script), exercises merged, and the configuration replaces the current one, applied by reloading the page. The diver's state (tissues, surface interval) is not part of it.
- **ⓘ Simulation details** (Settings tab) opens a dialog presenting the model: what is simulated from the manual, the values assumed or deduced when the manual does not give them, what is not simulated, and its configurable alerts with the values in use.

## Exercises

The **Exercises** tab offers situations to provoke and observe, for a student on their own: run out of no-deco time, ascend too fast, do the safety stop, do decompression stops, go above a stop, go past the gas's maximum depth, make a repetitive dive, switch to a deco gas (multi-gas computers only). Each exercise resets the dive and starts, paused, from a described situation (e.g. "at 25 m for 10 min"); the simulator checks the diver's state to tell whether it is passed. The debrief lists what the chosen computer signalled and when, and what its rules say (from its manual). Exercises are about behaviour (which signal, when, what follows), not about stop times, which are only approximated for proprietary algorithms. Passed exercises are remembered in the browser, per computer: doing one again with another model shows how differently they react.

## Several gases

The Settings tab lets the diver carry up to two decompression gases (nitrox from 40 to 80 % or pure oxygen), each in a stage tank (7 L, AL40 or AL80, filled before the dive). The gas is switched during the dive with the buttons of the computer shown, following the procedure of its manual (prompt at the gas MOD, menu or list of gases, confirmation); the gas breathed then changes for every computer compared, and it is drawn from its own tank. The deco gases are sorted by rising oxygen content (G2 below G3, as the Mares require); when a stage tank runs empty (or the diver switches back to it once empty), the diver goes back to the main tank, with a notice under the computer for 30 s and a note in the logbook, instead of raising the out-of-air rescue alert. The transmitter is on the main tank: the computers that tie a transmitter to each gas (Mares, Scubapro, Suunto D5, EON Core and Nautic, Garmin, Aqualung i770R) show no tank pressure on a deco gas, while the Shearwater and the Odyssey keep showing T1. Computers whose simulated mode holds several gases: Mares Quad Ci, Genius, Sirius, Quad 2, Quad Air (3 gases) and Puck Pro (2); Scubapro G2, G3 and Luna 2.0 AI (PMG option to enable); Suunto D5 and EON Core (Multiple gases option to enable) and Nautic (Multigas mode, up to 5 gases, SWITCH GAS prompt); Aqualung i330R (3) and i770R (4); Azoth Systems Odyssey; Cressi DaVinci (4 gases, GAS 2 to enable; SWITCH TO warning at the stop, the calculation using only the gas breathed); SEAC Screen (2 mixes) and Tablet (3 mixes), MIX 2 to enable, the O2 % flashing when the switch is possible, then CHANGE MIX TO … NO / YES; Garmin Descent Mk3i (Single-Gas mode: backup gases, left out of the calculation until activated; Multi-Gas mode: decompression gases, "Safe to switch to…" prompt, Not Now / Never turning the gas into a backup gas), Garmin Descent X30 and X50i (same modes; "Switch to … now?" prompt, declined or ignored it comes back two minutes later, the gas staying in the calculation); Shearwater Perdix 2 (3 GasNx mode, the default, up to 3 gases; OC Tec mode with its technical screen, up to 5 gases, GF 30/70, no safety stop) Peregrine TX (3 GasNx mode, the default) Teric (OC Rec and OC Tec modes, up to 5 gases, Select Gas from the main menu or the FUNC button) and Perdix 3 (3 GasNx mode, up to 3 gases; OC Tec mode, up to 5 gases, GF 50/70; Select Gas from the main menu), with the Select Gas menu (gases 2 and 3 can be turned off in the settings, as in Define Gas: shown in magenta and left out of the calculation, they are turned on again when selected under water). Depending on the manual, the ascent time counts every gas carried (Quad Ci, Quad 2, Genius and Sirius in PREDICTIVE mode, G2, G3 and Luna except a gas excluded after an unanswered prompt, D5, EON Core, Nautic, Shearwater except gases turned off, Garmin in Multi-Gas mode except backup gases, the Odyssey's DTR) or only the gas breathed (Quad Air, as its manual states; Puck Pro, i330R and i770R, not stated by their manuals). Every multi-gas computer lets the diver switch back to the bottom gas from its menu or gas list. The Goa, the Donatello and the Zoop Novo hold a single gas in the simulated mode, like the Perdix 2 and the Peregrine TX in Nitrox mode. A computer that does not hold the gas breathed (single-gas model, or more gases carried than it holds) keeps the last gas programmed in it: its display, MOD, no-deco time and ascent plan use that gas, while the tissues stay the diver's (shared by every computer, a limit of the simulator, except for the approximated models that compute with their own variant of the tissues). The "Switch to the deco gas" exercise is offered on the multi-gas computers; the others use a single gas.

## Surface, boat and repetitive dives

The tank is not refilled automatically between dives. Five seconds after surfacing during a dive, a boat comes alongside the diver and offers three choices in a comic speech bubble, in both the 2D and 3D views. **Break on board** (15 min to 4 h, chosen in a list): the diver climbs aboard, the dive ends, the surface interval runs by in a short animation (the diver swims to the boat's lowered ladder and climbs it, while the bubble tells a random divers' joke) and the diver is put back in the water with a full tank; the next descent is a new dive. **Go again with a full tank**: the tank is handed down in the water; going back down within 3 minutes carries on the same dive, as the computers do. **Carry on with this tank**: the boat leaves. After an ascent clearly too fast (average above 15 m/min over its last 10 m, the rescue alert's criterion, whatever the computer), the boat first says the ascent was too fast and that the procedure from your training should be started. The analog pressure gauge shown beside the computer opens with a click or a tap as a floating gauge that can be dragged anywhere and resized from its corner (to follow it next to the computer, e.g. to check a gas planning rule during the ascent); a tap or its ✕ puts it back. Its position and size are remembered. A dive is also closed after 3 minutes at the surface. Tissues stay loaded from one dive to the next; the logbook shows each dive's type: consecutive (surface interval under 15 min), repetitive (under 12 h) or single.

## Drawing a profile

In the **Logbook** tab, the **Draw a profile…** button opens a depth / time chart: a tap adds a point, a point moves by dragging it (steps of 15 s and 0.5 m), and the selected point can also be set with the keyboard. Each segment's rate is shown; an ascent faster than 10 m/min is drawn in orange (a mark on the drawing, not a computer's limit). **Replay** plays the profile with the replay controls, on computers reset with their current settings, without saving it; you can switch computers to compare how they react to the same profile. **Dive this profile** (at the surface between dives) has the diver follow it now, with their tissues, tank and gases (deco gases are switched with the computer's buttons): the dive is saved to the logbook as “Drawn profile”, with recap and replay, and the next one is a repetitive dive; a banner under the water column says so, and “Take back control” gives the controls back to the diver where they are. **Save to the logbook** does the same at once, without showing the dive (about a second): the shown computer's alerts are noted for the recap, with its display, but without bubbles or sounds, and deco gases are not switched. The profile is followed **as drawn**: the diver does not make the stops the computer asks for, a stop missing from the drawing is a missed stop. For “Replay”, main gas, tank, breathing rate and transmitter are those of the Settings tab, and deco gases are not used. The last profile is kept in the browser. It is not a planning tool.

## Replaying your Subsurface dives (experimental)

In the **Logbook** tab, the **Subsurface…** button opens a `.ssrf` file and lists its dives (date, site, country, computer, duration, depth). The chosen dive is played with the replay controls, on the computer that recorded it when that exact model is simulated, otherwise on the computer shown; you can switch to compare. Taken from the file: the profile, the gases and gas switches, the main tank pressure, the temperature; the breathing rate, used for gas times (RBT…), is measured over the last 2 minutes of pressure. The dives of the previous 48 h are simulated first. The file is read in the browser: it is neither sent nor kept.

**This is not what your computer showed**, but the simulator's calculation on your profile: unpublished algorithms are approximated (≈), the device's settings are not in the file (check them), the calculation assumes sea water at sea level, and the adaptation of decompression to workload (ADT) is not simulated. The ceiling and the alerts are not marked on the profile.

## MN90 tables

> [!NOTE]
> This is an unofficial transcription, neither published nor endorsed by the FFESSM: only the federal booklet prevails.

The **MN90** button (in the header, next to the computer list) opens, at any time, the French federal air tables (FFESSM tables based on the French Navy's MN90, July 2005 booklet) and shows where the diver stands in them (the dive is paused while it is open and resumes on closing), as a book whose pages are turned (◀ ▶ or the arrow keys): first the dive (type, depth, time, result), then each table used in the order it is read — Table I (previous dive's group × surface interval → residual nitrogen), Table II (residual nitrogen × depth of the second dive → penalty time) for a repetitive dive, then the depth's stop table (line → stops, DTR, group) — with the row, the column and the value read highlighted and the reading explained (next value up or down as the booklet requires). During the dive it shows the stops if the diver left the bottom now and when the next line is reached; at the surface, the last dive and the tables to read before diving again. Rules applied from the booklet: dive time counted until leaving the bottom, any minute started counts; an ascent slower than 15 m/min adds its time up to the first stop (slow ascent), so the time stops on reaching the first stop (the surface without stops); consecutive dives (under 15 min apart): times added, deepest depth; repetitive dives (15 min to 12 h): penalty time; nitrox: equivalent air depth; warnings for the emergency tables beyond 60 m, a previous dive without group (*), out of the tables, more than two dives in 24 hours, rapid ascent. Not simulated: the rapid-ascent and missed-stop procedures, pure-oxygen stops, Table III (oxygen at the surface), altitude. The Compare tab also has an MN90 row for the dive in progress: no-stop time left, first stop, DTR (in the TTS column) and group; a click opens the tables. A blank cell of Table I is read as no residual nitrogen left to count (the booklet does not say).

## 3D view

The **2D | 3D** button at the top of the dive area switches to a playful 3D view with three environments: coral reef (reef flat, slope down to the sand and coral heads), wreck (overgrown with corals) and wall (plateau and a wall dropping into the blue). The diver swims freely: drag horizontally, use the ◀ / ▶ arrow keys or the on-screen buttons to turn (full turns allowed), drag vertically to change the target depth. Right-click or Shift + drag to orbit the camera, double-click to recentre it. The seabed, the wreck, the rocks and the corals are solid: the diver swims along them instead of through them and rests on them when descending; they never lift the diver, so the depth profile stays entirely under the user's control. Rendering: caustics, light getting darker and bluer with depth (a torch takes over), Snell's window, swaying corals, seagrass and algae; at the surface the camera rises above the water: sky, swell with foam on the crests, the diver and the boat riding it. Sea life: schools of fish, a turtle, anemones whose clownfish hide when the diver comes close, starfish and sea urchins, pulsing jellyfish, gliding eagle rays and reef sharks keeping their distance. The diver is a textured, rigged model, [“Diver”](https://sketchfab.com/3d-models/diver-9a415258dec4449c9faf28f11a5b6831) by ucdavisterc on Sketchfab ([CC BY 4.0](https://creativecommons.org/licenses/by/4.0/), see [Licence](#licence)), that swims with its legs only, arms still, hands crossed in front gripping the forearms; the 2D diver is drawn after it. The simulation is the same in both views; three.js is only loaded the first time the 3D view is opened.

## Structure

```
src/engine/      engine: Bühlmann ZHL-16C + GF, gases, O2 toxicity (CNS/OTU), dive session, MN90 tables
src/computers/   one folder per simulated computer (grouped by brand when they share rules:
                 mares/, scubapro/, cressi/, suunto/): rules.ts (model-specific rules),
                 index.ts (display and buttons), its style sheet; base/ and common/ are shared
src/app/         interface: settings, tabs, dialogs, guided tour, logbook, exercises, simulation loop
src/ui/          2D scene (water column), 3D view (scene3d/, three.js), charts, gauges, tour
src/styles/      page style sheets (the computers' sheets live next to their code)
scripts/         calibration, scenario and regression (snapshot) scripts
```

## For instructors

Many instructors use the simulator in class. If you do:

- **You remain responsible for your teaching.** The simulator illustrates principles (tissue loading, stops, how computers react to an error); it does not replace the manual of each student's real computer, nor your agency's procedures, tables and training material.
- **Check what you present** against the official manual of the model shown (the "ⓘ Simulation details" dialog lists, for each model, what is simulated, assumed or not simulated).
- **Remind students** that their own computer may behave differently (firmware, settings, model), and that the ≈ computers' stop times are only approximations.
- Report any gap you notice (issue or e-mail): it will be fixed and recorded in the [change log](CHANGELOG.md).

## Terms of use

These terms are also shown in the app (About › Terms of use).

- **Intended use:** learning and teaching diving, only. Never use the simulator to plan, conduct or check a real dive, nor to choose or set up equipment.
- **No warranty:** the simulator is provided free of charge, "as is", with no warranty of accuracy, completeness or fitness for a particular purpose (GNU AGPL v3, sections 15 and 16). To the extent permitted by law, its authors cannot be held liable for its use.
- **Known limits:** algorithms marked ≈ are approximated and their values differ from the real device; even a public algorithm (✓) may be applied differently by the real device (rounding, calculation assumptions, undocumented margins); displays are interpretations; only part of the modes and features is simulated; tissues are shared by every computer compared, except for the approximated models that compute with their own variant (Scubapro, Mares RGBM, Pelagic Z+); manufacturers may change their devices without the simulator following.
- **MN90 tables:** an unofficial transcription of the FFESSM booklet of July 2005, neither published nor endorsed by the FFESSM. Only the federal booklet prevails.
- **Corrections:** a reported error (gap with a manual, wrong calculation) is fixed as soon as possible and recorded in the [change log](CHANGELOG.md).
- **Contact:** [antoalex@free.fr](mailto:antoalex@free.fr) or a GitHub issue.

## Trademarks and affiliation

This project is independent and **is not affiliated with, endorsed or sponsored by** the manufacturers mentioned. Aqualung, Aqua Lung, Azoth Systems, Odyssey, Shearwater, Perdix, Peregrine, Garmin, Descent, Suunto, EON Core, Zoop, Nautic, Mares, Puck, Quad, Genius, Sirius, Scubapro, Galileo, Luna, Cressi, Goa, Donatello, DaVinci, SEAC, Screen and Tablet are trademarks of their respective owners; they are only mentioned to identify the models whose displays inspired this simulator. No manufacturer logo, code or artwork is included.

If you represent one of these manufacturers and would like something changed or removed, please open an issue.

## Privacy

The hosted version counts visits anonymously with [GoatCounter](https://www.goatcounter.com) (page, country, language, screen size, browser; no cookie, no identifier, no IP address kept; never the content of your dives or settings). It can be turned off in the About dialog or with the browser's Do Not Track setting. Nothing is sent when running locally.

## Licence

Copyright © 2026 Antoine ALEXANDRE (Antjac) — [https://github.com/Antjac/DiveComputerSimulator](https://github.com/Antjac/DiveComputerSimulator)

Free software under the [GNU Affero General Public License v3.0](LICENSE) or (at your option) any later version.

- **Everyone may use the simulator freely**, including dive instructors, clubs and commercial dive centres.
- **You may study, modify and redistribute the code**, provided that you keep this copyright notice and distribute your version under the same licence, with its complete source code.
- **This also applies online:** anyone who makes a modified version available as a website or service must offer its users the complete source code of that version (AGPL, section 13).

The software is provided "as is", without any warranty. The authors cannot be held liable for its use.

The 3D view's diver (`public/models/diver.glb`) is [“Diver”](https://sketchfab.com/3d-models/diver-9a415258dec4449c9faf28f11a5b6831) by ucdavisterc, under the [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) licence; modified: the animation of the arms, hands and neck is dropped, the arms are posed with the hands crossed in front, gripping the forearms and the materials are converted when loading.
