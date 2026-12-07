export type Lang = 'fr' | 'en';

const dict = {
  title: { fr: 'Simulateur d’ordinateurs de plongée', en: 'Dive Computer Simulator' },
  rateUp: { fr: 'Signe « monter » : monter plus vite / descendre moins vite (1 m/min)', en: '“Go up” sign: ascend faster / descend slower (1 m/min)' },
  rateDown: { fr: 'Signe « descendre » : descendre plus vite / monter moins vite (1 m/min)', en: '“Go down” sign: descend faster / ascend slower (1 m/min)' },
  rateStop: { fr: 'Signe « stabiliser, rester à ce niveau » : vitesse nulle', en: '“Level off, stay at this depth” sign: zero speed' },
  rateCmd: { fr: 'consigne', en: 'set' },
  rateTarget: { fr: 'vers', en: 'to' },
  computer: { fr: 'Ordinateur', en: 'Computer' },
  /** Label of the computer list in the header: the displays are interpretations, not reproductions. */
  computerPick: { fr: 'Ordinateur inspiré de', en: 'Computer inspired by' },
  settings: { fr: 'Réglages', en: 'Settings' },
  advanced: { fr: 'Réglages avancés', en: 'Advanced settings' },
  gas: { fr: 'Gaz', en: 'Gas' },
  decoGas: { fr: 'Gaz de déco {n}', en: 'Deco gas {n}' },
  noDecoGas: { fr: 'Aucun', en: 'None' },
  stageTank: { fr: 'Bloc relais', en: 'Stage tank' },
  multiGasNone: { fr: 'Cet ordinateur ne gère qu’un gaz dans ce mode : les gaz de déco n’y sont pas programmés.', en: 'This computer holds a single gas in this mode: the deco gases are not programmed in it.' },
  multiGasSome: { fr: 'Cet ordinateur gère {n} gaz dans ce mode : les gaz en trop n’y sont pas programmés.', en: 'This computer holds {n} gases in this mode: the extra gases are not programmed in it.' },
  multiGasHow: { fr: 'Changement de gaz en plongée : avec les boutons de l’ordinateur (voir l’aide de ses boutons).', en: 'Gas switch during the dive: with the computer’s buttons (see its button help).' },
  gasLocked: { fr: 'Changement de gaz impossible pendant la plongée', en: 'Gas cannot be changed during the dive' },
  site: { fr: 'Fond du site', en: 'Site depth' },
  btnPress: { fr: 'Appui', en: 'Press' },
  btnHold: { fr: 'Appui long', en: 'Hold' },
  notSimulated: { fr: 'non simulé', en: 'not simulated' },
  btnInactive: { fr: 'Bouton inactif dans ce simulateur', en: 'Button inactive in this simulator' },
  envReef: { fr: 'Récif corallien', en: 'Coral reef' },
  envWreck: { fr: 'Épave', en: 'Wreck' },
  envWall: { fr: 'Tombant', en: 'Wall' },
  hint3d: {
    fr: 'Glisser ↕ : profondeur visée · glisser ↔ ou ◀/▶ : tourner · clic droit ou Maj + glisser : pivoter la caméra · double-clic : recentrer',
    en: 'Drag ↕: target depth · drag ↔ or ◀/▶: turn · right-click or Shift + drag: orbit the camera · double-click: recentre',
  },
  hint3dTouch: { fr: 'Glisser ↕ : profondeur · ↔ : tourner', en: 'Drag ↕: depth · ↔: turn' },
  // Phones (app/mobile.ts, app/tabs.ts): ⋯ menu, sizes of the water column and of the sheet.
  more: { fr: 'Menu', en: 'Menu' },
  mMn90: { fr: 'Tables MN90', en: 'MN90 tables' },
  mAlerts: { fr: 'Explications des alertes', en: 'Alert explanations' },
  mAlertsBubble: { fr: 'Bulles', en: 'Bubbles' },
  mAlertsPause: { fr: 'Avec pause', en: 'With pause' },
  mSound: { fr: 'Sons des alarmes', en: 'Alarm sounds' },
  mTips: { fr: 'Infobulles', en: 'Tooltips' },
  sceneGrow: { fr: 'Agrandir la vue', en: 'Enlarge the view' },
  sceneShrink: { fr: 'Réduire la vue', en: 'Shrink the view' },
  sheetGrow: { fr: 'Agrandir le panneau', en: 'Enlarge the panel' },
  sheetShrink: { fr: 'Réduire le panneau', en: 'Shrink the panel' },
  tourInMenu: { fr: 'Ce réglage est dans le menu <b>⋯</b>.', en: 'This setting is in the <b>⋯</b> menu.' },
  tourEndPhoneB: {
    fr: 'L’aide, dans le menu <b>⋯</b>, permet de relancer cette visite ; « À propos », au même endroit, détaille les modèles simulés et leurs limites. Rappel : outil pédagogique, jamais pour planifier une vraie plongée.',
    en: 'The help, in the <b>⋯</b> menu, lets you replay this tour; “About”, in the same place, details the simulated models and their limits. Reminder: educational tool, never for planning a real dive.',
  },
  view3dError: { fr: 'Vue 3D indisponible (WebGL non pris en charge)', en: '3D view unavailable (WebGL not supported)' },
  updReady: { fr: 'Une nouvelle version du simulateur est disponible.', en: 'A new version of the simulator is available.' },
  updLose: { fr: 'La plongée en mémoire (et son intervalle de surface) sera perdue ; le carnet et les réglages sont gardés.', en: 'The dive in memory (and its surface interval) will be lost; the logbook and settings are kept.' },
  updApply: { fr: 'Mettre à jour', en: 'Update' },
  updLater: { fr: 'Plus tard', en: 'Later' },
  paneResize: { fr: 'Glisser pour redimensionner · double-clic : taille par défaut', en: 'Drag to resize · double-click: default size' },
  speed: { fr: 'Vitesse du temps', en: 'Time speed' },
  pause: { fr: 'Pause', en: 'Pause' },
  play: { fr: 'Reprendre', en: 'Resume' },
  reset: { fr: 'Réinitialiser (tissus saturés à l’air)', en: 'Reset (tissues at surface equilibrium)' },
  resetShort: { fr: 'Réinitialiser', en: 'Reset' },
  surfaceSkip: { fr: 'Intervalle surface +1 h', en: 'Surface interval +1 h' },
  algorithm: { fr: 'Algorithme', en: 'Algorithm' },
  modelNotes: { fr: 'Détails de la simulation', en: 'Simulation details' },
  exact: { fr: 'Algorithme public, paramètres publiés', en: 'Public algorithm, published parameters' },
  approx: { fr: 'Algorithme propriétaire : approximation', en: 'Proprietary algorithm: approximation' },
  approxVariant: { fr: 'Variante non documentée : approximation', en: 'Undocumented variant: approximation' },
  compare: { fr: 'Comparaison des ordinateurs', en: 'Computer comparison' },
  compareShort: { fr: 'Comparer', en: 'Compare' },
  exercisesShort: { fr: 'Exercices', en: 'Exercises' },
  exIntro: {
    fr: 'Des situations de plongée à provoquer pour observer comment votre ordinateur réagit. Chaque exercice part d’une situation préparée par le simulateur ; refaites-le avec d’autres ordinateurs pour comparer leurs réactions.',
    en: 'Dive situations to provoke and watch how your computer reacts. Each exercise starts from a situation prepared by the simulator; do it again with other computers to compare how they react.',
  },
  exResetNote: {
    fr: 'Commencer un exercice remet la plongée et le carnet à zéro. Le simulateur est un outil pédagogique : il ne remplace ni votre formation ni le manuel de votre ordinateur.',
    en: 'Starting an exercise resets the dive and the logbook. The simulator is a teaching aid: it replaces neither your training nor your computer’s manual.',
  },
  exStart: { fr: 'Commencer', en: 'Start' },
  exPassed: { fr: 'réussi', en: 'passed' },
  exDoneWith: { fr: 'Réussi avec :', en: 'Passed with:' },
  exQuit: { fr: 'Quitter l’exercice', en: 'Leave the exercise' },
  exSituation: { fr: 'Situation :', en: 'Situation:' },
  exTask: { fr: 'À faire :', en: 'To do:' },
  exObserve: { fr: 'À observer sur votre ordinateur :', en: 'To watch on your computer:' },
  exReady: {
    fr: 'La simulation est en pause, avec votre {name}. Lisez la consigne, regardez l’écran, puis lancez la plongée.',
    en: 'The simulation is paused, with your {name}. Read the task, look at the screen, then start the dive.',
  },
  exGo: { fr: 'C’est parti', en: 'Go' },
  exRunning: { fr: 'exercice en cours', en: 'exercise in progress' },
  exRestart: { fr: 'Recommencer', en: 'Start again' },
  exSuccess: { fr: 'Exercice réussi', en: 'Exercise passed' },
  exFailed: { fr: 'Exercice non réussi', en: 'Exercise not passed' },
  exSignals: { fr: 'Ce que votre {name} a signalé (temps depuis le départ) :', en: 'What your {name} signalled (time since the start):' },
  exNoSignal: { fr: 'Aucun signal.', en: 'No signal.' },
  exSignalsNote: {
    fr: 'Ce sont les situations détectées par le simulateur ; le texte exact et le son sont ceux de l’écran de l’ordinateur.',
    en: 'These are the situations detected by the simulator; the exact text and sound are those of the computer’s screen.',
  },
  exRules: { fr: 'Ce que disent ses règles (d’après son manuel) :', en: 'What its rules say (from its manual):' },
  exDetails: { fr: 'Voir les détails de la simulation de ce modèle', en: 'See this model’s simulation details' },
  exRedoWith: { fr: 'Refaire avec un autre ordinateur', en: 'Do it again with another computer' },
  exBannerOpen: { fr: 'Consignes', en: 'Instructions' },
  exChoose: { fr: 'Choisir un ordinateur…', en: 'Choose a computer…' },
  exMod: { fr: 'Profondeur maximale (MOD) dépassée', en: 'Maximum operating depth (MOD) exceeded' },
  compareNote: {
    fr: '<b>Comparaison à but pédagogique</b> : elle explique pourquoi les ordinateurs ne donnent pas la même décompression, sans être absolument représentative des appareils réels ; elle ne sert ni à choisir un ordinateur ni à planifier une plongée. <b>✓</b> Algorithme public (Bühlmann + GF) avec les paramètres publiés, ou tables MN90 transcrites ; l’appareil réel peut toutefois s’en écarter (arrondis, hypothèses de calcul, marges non documentées, firmware) : quelques minutes d’écart sur les paliers sont possibles. <b>≈</b> Algorithme non publié ou variante non documentée : NDL calée sur les tables publiées, mais paliers et DTR seulement extrapolés, donc non affichés (estimation non vérifiée au survol), sauf pour les modèles dont les paliers sont aussi calés sur des mesures en caisson d’appareils réels (Scubapro, Mares Quad Air et Puck Pro, Aqualung i770R : voir « Détails de la simulation »), affichés à quelques minutes près. Comparez leurs réactions plus que les minutes.',
    en: '<b>Comparison for educational purposes</b>: it explains why computers do not give the same decompression, without being fully representative of the real devices; it is not for choosing a computer or planning a dive. <b>✓</b> Public algorithm (Bühlmann + GF) with the published parameters, or transcribed MN90 tables; the real device may still depart from it (rounding, calculation assumptions, undocumented margins, firmware): stops may differ by a few minutes. <b>≈</b> Unpublished algorithm or undocumented variant: NDL fitted to the published tables, but stops and TTS only extrapolated, so not shown (unverified estimate on hover), except for the models whose stops are also fitted to chamber measurements of real computers (Scubapro, Mares Quad Air and Puck Pro, Aqualung i770R: see “Simulation details”), shown to within a few minutes. Compare how they react more than the minutes.',
  },
  stopRequired: { fr: 'Palier obligatoire', en: 'Stop required' },
  extrapolated: {
    fr: 'Algorithme non publié : estimation extrapolée, non vérifiée',
    en: 'Unpublished algorithm: extrapolated, unverified estimate',
  },
  tissuesShort: { fr: 'Tissus', en: 'Tissues' },
  logShort: { fr: 'Carnet', en: 'Logbook' },
  units: { fr: 'Unités', en: 'Units' },
  metric: { fr: 'Métrique (m, bar, °C)', en: 'Metric (m, bar, °C)' },
  imperial: { fr: 'Impérial (ft, psi, °F)', en: 'Imperial (ft, psi, °F)' },
  imperialShort: { fr: 'Impérial', en: 'Imperial' },
  tank: { fr: 'Bloc', en: 'Tank' },
  rmv: { fr: 'Conso. en surface', en: 'Surface RMV' },
  // Rescue alert (session.emergency, main.ts renderRescue)
  rescueAlert: { fr: 'Alerte secours', en: 'Rescue alert' },
  enabled: { fr: 'Activé', en: 'On' },
  disabled: { fr: 'Désactivé', en: 'Off' },
  rescueHelp: {
    fr: 'Arrête la simulation après une remontée trop rapide ou des paliers obligatoires non faits (pas le palier de principe). Un bloc vide l’arrête toujours.',
    en: 'Stops the simulation after an ascent that is too fast or required stops left undone (not the safety stop). An empty tank always stops it.',
  },
  rescueStop: { fr: 'Simulation arrêtée', en: 'Simulation stopped' },
  rescueAirT: { fr: 'Panne d’air', en: 'Out of air' },
  rescueAirB: { fr: 'Le bloc est vide, à {depth}.', en: 'The tank is empty, at {depth}.' },
  rescueRapidT: { fr: 'Remontée trop rapide', en: 'Ascent too fast' },
  rescueRapidB: {
    fr: 'Vitesse moyenne de {rate} de {from} à {to} (alerte au-delà de {max}).',
    en: 'Average speed of {rate} from {from} to {to} (alert above {max}).',
  },
  rescueToSurface: { fr: 'la surface', en: 'the surface' },
  rescueDecoT: { fr: 'Paliers non effectués', en: 'Stops not completed' },
  rescueDecoB: {
    fr: 'Arrivée en surface avec des paliers encore obligatoires, quel que soit l’ordinateur : un compartiment dépasse sa valeur M de surface (SurfGF {gf} %, Bühlmann ZH-L16C sans gradient factors).',
    en: 'Surfaced while decompression stops were still required, whatever the computer: a compartment exceeds its surface M-value (SurfGF {gf} %, Bühlmann ZH-L16C without gradient factors).',
  },
  rescueFoot: {
    fr: 'Lors d’une vraie plongée, ce serait une urgence : appliquez les procédures apprises en formation, qui peuvent différer selon les fédérations. « Faire une nouvelle plongée » repart sans azote résiduel ; la plongée interrompue reste dans le carnet.',
    en: 'On a real dive, this would be an emergency: follow the procedures from your training, which may differ between agencies. “Start a new dive” begins with no residual nitrogen; the interrupted dive stays in the logbook.',
  },
  rescueReset: { fr: 'Faire une nouvelle plongée', en: 'Start a new dive' },
  rescueRecap: { fr: 'Voir le récapitulatif de cette plongée', en: 'See this dive’s recap' },
  transmitter: { fr: 'Émetteur (sonde)', en: 'Transmitter' },
  transmitterModel: { fr: 'Émetteur compatible', en: 'Compatible transmitter' },
  noTransmitter: { fr: 'Cet ordinateur n’a pas d’émetteur : manomètre à côté.', en: 'No transmitter for this computer: gauge shown beside it.' },
  on: { fr: 'Activé', en: 'On' },
  onSpg: { fr: 'Activé + manomètre', en: 'On + gauge' },
  off: { fr: 'Désactivé (manomètre)', en: 'Off (gauge)' },
  gasTime: { fr: 'Gaz (min)', en: 'Gas (min)' },
  spg: { fr: 'Manomètre', en: 'Pressure gauge' },
  tankCol: { fr: 'Bloc', en: 'Tank' },
  LOW_GAS: { fr: 'Réserve atteinte', en: 'Reserve reached' },
  OUT_OF_GAS: { fr: 'Bloc vide !', en: 'Out of gas!' },
  STAGE_EMPTY: { fr: 'Bloc relais vide : retour au bloc principal', en: 'Stage tank empty: back on the main tank' },
  deviceHint: {
    fr: 'Appuyez sur les boutons de l’ordinateur, maintenez-les pour un appui long. À la souris, le survol d’un bouton affiche sa fonction.',
    en: 'Press the computer’s buttons, keep them pressed for a long press. With a mouse, hovering over a button shows what it does.',
  },
  ndl: { fr: 'NDL (min)', en: 'NDL (min)' },
  stop: { fr: 'Palier', en: 'Stop' },
  tts: { fr: 'DTR (min)', en: 'TTS (min)' },
  gfs: { fr: 'GF', en: 'GF' },
  profile: { fr: 'Profil de plongée', en: 'Dive profile' },
  tissues: { fr: 'Saturation des 16 compartiments', en: '16-compartment loading' },
  tissuesNow: { fr: 'À la profondeur (GF99)', en: 'At depth (GF99)' },
  tissuesSurf: { fr: 'En surface (SurfGF)', en: 'At the surface (SurfGF)' },
  leading: { fr: 'Tissu directeur', en: 'Leading tissue' },
  gf99Help: {
    fr: 'GF99 : sursaturation du compartiment le plus chargé à la profondeur actuelle, en % de la valeur M (0 % = tissu à la pression ambiante, 100 % = limite de Bühlmann). 0 % tant que le tissu reste sous la pression ambiante.',
    en: 'GF99: supersaturation of the most loaded compartment at the current depth, in % of the M-value (0 % = tissue at ambient pressure, 100 % = Bühlmann limit). 0 % while the tissue stays below ambient pressure.',
  },
  surfGfHelp: {
    fr: 'SurfGF : le GF qu’on aurait en remontant instantanément en surface. Au-dessus du GF haut de l’ordinateur, une sortie directe n’est pas permise.',
    en: 'SurfGF: the GF you would have if you surfaced instantly. Above the computer’s GF high, a direct ascent is not allowed.',
  },
  tissuesHelpSurf: {
    fr: 'Si l’on sortait maintenant. Au-dessus de 0 : GF de chaque compartiment (% du gradient de la valeur M, 100 % = limite de Bühlmann ; ligne jaune = GF haut de l’ordinateur). En dessous : écart entre le tissu et la pression atmosphérique, en % de celle-ci (−30 % = tissu à 70 % de la pression atmosphérique). Ligne grise : azote de l’air, niveau d’équilibre au repos.',
    en: 'If you surfaced now. Above 0: each compartment’s GF (% of the M-value gradient, 100 % = Bühlmann limit; yellow line = the computer’s GF high). Below 0: gap between the tissue and atmospheric pressure, as a % of it (−30 % = tissue at 70 % of atmospheric pressure). Grey line: nitrogen in air, the equilibrium level at rest.',
  },
  tissuesHelp: {
    fr: 'Au-dessus de 0 : tissu sursaturé, en % du gradient de la valeur M (le GF, 100 % = limite de Bühlmann). En dessous : écart entre le tissu et la pression ambiante, en % de celle-ci (−30 % = tissu à 70 % de la pression ambiante). Ligne grise : gaz inerte inspiré, vers lequel tendent tous les compartiments.',
    en: 'Above 0: supersaturated tissue, as % of the M-value gradient (the GF, 100 % = Bühlmann limit). Below 0: gap between the tissue and ambient pressure, as a % of it (−30 % = tissue at 70 % of ambient pressure). Grey line: inspired inert gas, which every compartment tends to.',
  },
  depth: { fr: 'Profondeur', en: 'Depth' },
  ceiling: { fr: 'Plafond', en: 'Ceiling' },
  time: { fr: 'Temps', en: 'Time' },
  logbook: { fr: 'Carnet de plongée', en: 'Logbook' },
  noDives: { fr: 'Aucune plongée terminée pour l’instant.', en: 'No completed dive yet.' },
  dive: { fr: 'Plongée', en: 'Dive' },
  duration: { fr: 'Durée', en: 'Duration' },
  maxDepth: { fr: 'Prof. max', en: 'Max depth' },
  avgDepth: { fr: 'Prof. moy.', en: 'Avg depth' },
  minTemp: { fr: 'Temp. min', en: 'Min temp' },
  si: { fr: 'Interv. surface', en: 'Surface int.' },
  // Dive type from the surface interval before it: under 15 min consecutive, under 12 h repetitive.
  diveType: { fr: 'Type', en: 'Type' },
  diveSingle: { fr: 'Simple', en: 'Single' },
  diveConsecutive: { fr: 'Consécutive', en: 'Consecutive' },
  diveRepetitive: { fr: 'Successive', en: 'Repetitive' },
  diveTypeHelp: {
    fr: 'Consécutive : moins de 15 min d’intervalle surface ; successive : moins de 12 h ; simple : première plongée ou plus de 12 h.',
    en: 'Consecutive: surface interval under 15 min; repetitive: under 12 h; single: first dive or more than 12 h.',
  },
  // Logbook saved in the browser, export / import (app/logbook.ts, app/diveStore.ts).
  logDate: { fr: 'Date', en: 'Date' },
  logName: { fr: 'Nom', en: 'Name' },
  logNamePh: { fr: 'Nom de la plongée', en: 'Dive name' },
  logRename: { fr: 'Nommer la plongée', en: 'Name the dive' },
  logComputer: { fr: 'Ordinateur', en: 'Computer' },
  logRecap: { fr: 'Récapitulatif', en: 'Recap' },
  logExport: { fr: 'Exporter tout', en: 'Export all' },
  logExportShort: { fr: 'Exporter', en: 'Export' },
  logExportHelp: {
    fr: 'Enregistrer dans un fichier le carnet, la configuration (ordinateur affiché, réglages de chaque ordinateur, plongée, affichage, langue) et les exercices réussis',
    en: 'Save to a file the logbook, the configuration (computer shown, settings of every computer, dive, display, language) and the passed exercises',
  },
  logImport: { fr: 'Importer…', en: 'Import…' },
  logImportHelp: { fr: 'Reprendre tout ou partie d’un fichier exporté', en: 'Take all or part of an exported file' },
  logClear: { fr: 'Vider le carnet', en: 'Clear the logbook' },
  logClearShort: { fr: 'Vider', en: 'Clear' },
  logClearConfirm: { fr: 'Confirmer ?', en: 'Confirm?' },
  logSaved: {
    fr: 'Le carnet est enregistré dans ce navigateur. « Exporter tout » l’enregistre dans un fichier avec la configuration, pour tout retrouver dans un autre navigateur ou sur un autre ordinateur. Cliquez sur une plongée pour voir son profil, sur le bouton en bout de ligne pour son récapitulatif.',
    en: 'The logbook is saved in this browser. “Export all” saves it to a file with the configuration, to find everything in another browser or on another computer. Click a dive to see its profile, the button at the end of its row for its recap.',
  },
  logMemory: {
    fr: 'Ce navigateur ne permet pas d’enregistrer le carnet : il sera perdu en quittant la page. Exportez-le pour le garder.',
    en: 'This browser does not let the logbook be saved: it will be lost when leaving the page. Export it to keep it.',
  },
  logImported: { fr: '{a} plongée(s) importée(s), {s} ignorée(s) (déjà présentes ou illisibles).', en: '{a} dive(s) imported, {s} skipped (already here or unreadable).' },
  logImportBad: { fr: 'Fichier non reconnu : ce n’est pas une sauvegarde exportée par ce simulateur.', en: 'File not recognised: it is not a backup exported by this simulator.' },
  // Import of a backup file (app/backup.ts).
  bkTitle: { fr: 'Importer une sauvegarde', en: 'Import a backup' },
  bkFile: { fr: 'Fichier « {f} », exporté le {d}. Cochez ce que vous voulez reprendre :', en: 'File “{f}”, exported on {d}. Tick what you want to take:' },
  bkDives: { fr: 'Carnet de plongée', en: 'Logbook' },
  bkDivesHelp: { fr: '{n} plongée(s), ajoutées à celles du carnet (sans doublons)', en: '{n} dive(s), added to those in the logbook (no duplicates)' },
  bkConfig: { fr: 'Configuration', en: 'Configuration' },
  bkConfigHelp: {
    fr: 'Ordinateur affiché ({c}), réglages de chaque ordinateur, paramètres de plongée, affichage, langue : remplace la configuration actuelle',
    en: 'Computer shown ({c}), settings of every computer, dive parameters, display, language: replaces the current configuration',
  },
  bkEx: { fr: 'Exercices réussis', en: 'Passed exercises' },
  bkExHelp: { fr: '{n} exercice(s), ajoutés à ceux déjà réussis', en: '{n} exercise(s), added to those already passed' },
  bkReload: {
    fr: 'La page sera rechargée pour appliquer la configuration : la saturation du plongeur repart de zéro (le carnet est conservé).',
    en: 'The page will reload to apply the configuration: the diver’s saturation starts again from zero (the logbook is kept).',
  },
  bkReloadDive: {
    fr: 'La page sera rechargée pour appliquer la configuration : la plongée en cours sera perdue et la saturation du plongeur repartira de zéro (le carnet est conservé).',
    en: 'The page will reload to apply the configuration: the dive in progress will be lost and the diver’s saturation will start again from zero (the logbook is kept).',
  },
  bkGo: { fr: 'Importer', en: 'Import' },
  bkCancel: { fr: 'Annuler', en: 'Cancel' },
  bkNothing: { fr: 'Rien à importer.', en: 'Nothing to import.' },
  bkExDone: { fr: 'Exercices réussis ajoutés.', en: 'Passed exercises added.' },
  bkConfigDone: { fr: 'Configuration enregistrée : elle s’applique au rechargement de la page.', en: 'Configuration saved: it applies when the page reloads.' },
  bkReloadNow: { fr: 'Recharger la page', en: 'Reload the page' },
  logAuto: { fr: 'Ouvrir le récapitulatif à la fin de chaque plongée', en: 'Open the recap at the end of every dive' },
  // Dive recap (app/recap.ts).
  rcTitle: { fr: 'Récapitulatif de plongée', en: 'Dive recap' },
  rcDiveN: { fr: 'Plongée n° {n}', en: 'Dive #{n}' },
  rcPrev: { fr: 'Plongée précédente', en: 'Previous dive' },
  rcNext: { fr: 'Plongée suivante', en: 'Next dive' },
  rcPrint: { fr: 'Imprimer', en: 'Print' },
  rcReplay: { fr: 'Revoir la plongée', en: 'Replay the dive' },
  // Replay of a dive (app/replay.ts).
  rpBadge: { fr: 'REPLAY', en: 'REPLAY' },
  rpOngoing: { fr: 'Plongée en cours (en pause)', en: 'Dive in progress (paused)' },
  rpResume: { fr: 'Reprendre la plongée', en: 'Resume the dive' },
  rpResumeShort: { fr: 'Reprendre', en: 'Resume' },
  rpPlay: { fr: 'Lire le replay', en: 'Play the replay' },
  rpExit: { fr: 'Quitter le replay', en: 'Leave the replay' },
  rpSeek: { fr: 'Instant de la plongée', en: 'Moment of the dive' },
  rpStart: { fr: 'Début de la plongée', en: 'Start of the dive' },
  rpEnd: { fr: 'Fin de la plongée', en: 'End of the dive' },
  rpPrevAlert: { fr: 'Alerte précédente', en: 'Previous alert' },
  rpNextAlert: { fr: 'Alerte suivante', en: 'Next alert' },
  rpNote: {
    fr: 'Tu ne peux plus manœuvrer le plongeur. Tu peux changer d’ordinateur (onglet Réglages) et utiliser ses boutons ; ceux que tu avais pressés pendant la plongée ne sont pas rejoués. Clique ou fais glisser sur le profil pour aller à un instant.',
    en: 'The diver can no longer be steered. You can switch computers (Settings tab) and use their buttons; the buttons pressed during the dive are not replayed. Click or drag on the profile to go to a moment.',
  },
  // Drawn profile (app/drawProfile.ts).
  dpOpen: { fr: 'Dessiner un profil…', en: 'Draw a profile…' },
  dpHelpShort: { fr: 'Dessiner un profil de plongée point par point et le rejouer tel quel sur les ordinateurs', en: 'Draw a dive profile point by point and replay it as drawn on the computers' },
  dpTitle: { fr: 'Profil dessiné', en: 'Drawn profile' },
  dpHelp: {
    fr: 'Touche le graphique pour ajouter un point, fais glisser un point pour le déplacer (pas de 15 s et 0,5 m). Le profil se termine en surface. Il est conservé dans le navigateur.',
    en: 'Tap the chart to add a point, drag a point to move it (steps of 15 s and 0.5 m). The profile ends at the surface. It is kept in the browser.',
  },
  dpNote: {
    fr: 'Le profil est rejoué tel quel : le plongeur ne fait pas les paliers que l’ordinateur demande, un palier absent du dessin est un palier manqué. « Rejouer » le joue sur des ordinateurs remis à zéro, avec le gaz principal, le bloc, la consommation et l’émetteur des Réglages ; « Plonger ce profil » le plonge maintenant, « Enregistrer dans le carnet » d’un coup : la plongée va au carnet. Ce n’est pas un outil de planification.',
    en: 'The profile is replayed as drawn: the diver does not make the stops the computer asks for, a stop missing from the drawing is a missed stop. “Replay” plays it on reset computers, with the main gas, tank, breathing rate and transmitter of the Settings; “Dive this profile” dives it now, “Save to the logbook” at once: the dive goes to the logbook. It is not a planning tool.',
  },
  dpTime: { fr: 'Temps', en: 'Time' },
  dpDepth: { fr: 'Profondeur', en: 'Depth' },
  dpDelete: { fr: 'Supprimer le point', en: 'Delete the point' },
  dpExample: { fr: 'Exemple', en: 'Example' },
  dpPlay: { fr: 'Rejouer', en: 'Replay' },
  dpPlayHelp: { fr: 'Rejoue le profil sur des ordinateurs remis à zéro, sans l’enregistrer dans le carnet', en: 'Replays the profile on reset computers, without saving it to the logbook' },
  dpDive: { fr: 'Plonger ce profil', en: 'Dive this profile' },
  dpDiveHelp: {
    fr: 'Le plongeur suit ce profil maintenant, avec ses tissus, son bloc et ses gaz : la plongée est enregistrée dans le carnet (récapitulatif, replay), et la suivante sera une successive',
    en: 'The diver follows this profile now, with their tissues, tank and gases: the dive is saved to the logbook (recap, replay), and the next one will be a repetitive dive',
  },
  dpDiveBusy: { fr: 'Possible seulement en surface entre deux plongées, hors exercice et hors replay', en: 'Only possible at the surface between dives, outside an exercise and a replay' },
  dpLive: {
    fr: 'Le plongeur suit le profil dessiné ; les gaz se changent avec les boutons de l’ordinateur. La plongée sera enregistrée dans le carnet.',
    en: 'The diver follows the drawn profile; gases are switched with the computer’s buttons. The dive will be saved to the logbook.',
  },
  dpLeave: { fr: 'Reprendre la main', en: 'Take back control' },
  dpSave: { fr: 'Enregistrer dans le carnet', en: 'Save to the logbook' },
  dpSaveHelp: {
    fr: 'Plonge ce profil d’un coup, sans l’afficher, à partir de l’état actuel du plongeur (tissus, bloc) : la plongée arrive dans le carnet avec son récapitulatif, et la suivante sera une successive',
    en: 'Dives this profile at once, without showing it, from the diver’s current state (tissues, tank): the dive arrives in the logbook with its recap, and the next one will be a repetitive dive',
  },
  dpSaving: { fr: 'Calcul de la plongée…', en: 'Simulating the dive…' },
  dpEdit: { fr: 'Modifier le profil…', en: 'Edit the profile…' },
  dpFast: { fr: 'remontée à plus de {r} (en orange)', en: 'ascent faster than {r} (in orange)' },
  // Imported Subsurface dives (app/subsurface.ts).
  ssHelp: { fr: 'Revoir une plongée d’un fichier Subsurface (.ssrf), fonction en test. Le fichier est lu dans le navigateur, rien n’est envoyé.', en: 'Replay a dive from a Subsurface file (.ssrf), experimental. The file is read in the browser, nothing is sent.' },
  ssBadge: { fr: 'en test', en: 'beta' },
  ssIntroTitle: { fr: 'Revoir une plongée Subsurface', en: 'Replay a Subsurface dive' },
  ssIntro: {
    fr: 'Choisis ton fichier Subsurface (.ssrf), puis une plongée : son profil est rejoué sur les ordinateurs du simulateur, avec les gaz, la pression et la température du fichier, après les plongées des 48 h précédentes. Le fichier est lu dans le navigateur, rien n’est envoyé.',
    en: 'Choose your Subsurface file (.ssrf), then a dive: its profile is replayed on the simulator’s computers, with the gases, pressure and temperature of the file, after the dives of the previous 48 h. The file is read in the browser, nothing is sent.',
  },
  ssPick: { fr: 'Choisir un fichier…', en: 'Choose a file…' },
  ssTitle: { fr: 'Plongées du fichier Subsurface', en: 'Dives of the Subsurface file' },
  ssOther: { fr: 'Autre fichier…', en: 'Another file…' },
  ssBad: { fr: 'Aucune plongée lisible : il faut un fichier Subsurface (.ssrf) avec des profils.', en: 'No readable dive: a Subsurface file (.ssrf) with profiles is needed.' },
  ssNote: {
    fr: 'Fonction en test, pour revoir un profil et non pour comparer des modèles de désaturation : algorithmes approchés, écarts probables avec l’appareil réel. Calcul du simulateur sur ton profil, et non ce que ton ordinateur a affiché. Gaz du fichier, eau de mer au niveau de la mer ; les plongées des 48 h précédentes sont prises en compte. Consommation mesurée sur 2 min ; l’adaptation de la déco à l’effort n’est pas simulée.',
    en: 'Experimental feature, for replaying a profile and not for comparing decompression models: approximated algorithms, differences with the real device are likely. The simulator’s calculation on your profile, not what your computer showed. Gases from the file, sea water at sea level; dives of the previous 48 h are taken into account. Breathing rate measured over 2 min; the adaptation of deco to workload is not simulated.',
  },
  ssAnother: { fr: 'Autre plongée…', en: 'Another dive…' },
  ssWait: { fr: 'Calcul des plongées précédentes…', en: 'Simulating the earlier dives…' },
  ssWarnTitle: { fr: 'Pour revoir un profil, pas pour comparer les ordinateurs', en: 'For replaying a profile, not for comparing computers' },
  ssWarn: {
    fr: 'Cette fonction sert uniquement à rejouer le profil d’une plongée sur le simulateur. Elle ne doit <b>en aucun cas</b> servir à comparer des modèles de désaturation ni à juger un ordinateur ou une plongée : la plupart des algorithmes sont approchés (≈), et même un algorithme exact dépend de réglages qui ne sont pas dans le fichier. Des écarts avec l’appareil réel (NDL, paliers, TTS) sont probables. Le replay montre le calcul du simulateur, pas ce que ton ordinateur a affiché. Fonction en test : elle peut changer et comporter des erreurs.',
    en: 'This feature is only for replaying a dive profile on the simulator. It must <b>never</b> be used to compare decompression models or to judge a computer or a dive: most algorithms are approximated (≈), and even an exact algorithm depends on settings that are not in the file. Differences with the real device (NDL, stops, TTS) are likely. The replay shows the simulator’s calculation, not what your computer showed. Experimental feature: it may change and contain errors.',
  },
  ssOwn: { fr: 'L’ordinateur du fichier est sélectionné ; ses réglages n’y figurent pas, vérifie-les.', en: 'The computer of the file is selected; its settings are not in the file, check them.' },
  ssNoModel: { fr: '« {m} » n’est pas simulé : l’ordinateur affiché est conservé.', en: '“{m}” is not simulated: the computer on screen is kept.' },
  rcReplayHelp: {
    fr: 'Rejoue la plongée en 2D sur l’ordinateur : avancer, reculer, accélérer, aller à un instant précis.',
    en: 'Plays the dive again in 2D on the computer: forward, back, faster, or jump to a given moment.',
  },
  rcSummary: { fr: 'En bref', en: 'At a glance' },
  rcKey: { fr: 'Points à retenir', en: 'Key points' },
  rcAlgo: { fr: 'Algorithme', en: 'Algorithm' },
  rcDecoSettings: { fr: 'Réglages de décompression', en: 'Decompression settings' },
  rcFirst: { fr: 'première plongée de la série', en: 'first dive of the series' },
  rcSeePrev: { fr: 'voir la plongée précédente', en: 'see the previous dive' },
  rcGasUsed: { fr: 'Gaz consommé', en: 'Gas used' },
  rcCns: { fr: 'CNS en fin de plongée', en: 'CNS at the end' },
  rcTtsMax: { fr: 'DTR max', en: 'Max TTS' },
  rcProfileHelp: {
    fr: 'Profondeur, et plafond de décompression calculé par l’ordinateur (zone rouge). Les numéros renvoient aux alertes plus bas.',
    en: 'Depth, and the decompression ceiling computed by the computer (red area). The numbers refer to the alerts below.',
  },
  rcSat: { fr: 'Saturation', en: 'Saturation' },
  rcSatHelp: {
    fr: 'Tissus du plongeur simulé (Bühlmann ZH-L16C sans facteurs de gradient, communs à tous les ordinateurs), et non le calcul propre de l’ordinateur. SurfGF : sursaturation du compartiment le plus chargé si l’on remontait instantanément en surface ; GF99 : la même à la profondeur du moment. 100 % = valeur M, limite de Bühlmann.',
    en: 'Tissues of the simulated diver (Bühlmann ZH-L16C without gradient factors, shared by every computer), not the computer’s own calculation. SurfGF: supersaturation of the most loaded compartment if you surfaced instantly; GF99: the same at the current depth. 100 % = M-value, the Bühlmann limit.',
  },
  rcMValue: { fr: 'valeur M', en: 'M-value' },
  rcGfHigh: { fr: 'GF haut', en: 'GF high' },
  rcTissues: { fr: 'Les 16 compartiments à la clôture de la plongée', en: 'The 16 compartments when the dive was closed' },
  rcTissuesHelp: {
    fr: 'Trois minutes après la sortie, quand la plongée est clôturée. Au-dessus de 0 : GF de chaque compartiment en surface (% du gradient de la valeur M ; ligne jaune = GF haut de l’ordinateur). En dessous : écart entre le tissu et la pression atmosphérique, en % de celle-ci.',
    en: 'Three minutes after surfacing, when the dive is closed. Above 0: each compartment’s GF at the surface (% of the M-value gradient; yellow line = the computer’s GF high). Below 0: gap between the tissue and atmospheric pressure, as a % of it.',
  },
  rcAlerts: { fr: 'Alertes', en: 'Alerts' },
  rcNoAlert: { fr: 'Aucune alerte pendant cette plongée.', en: 'No alert during this dive.' },
  rcNoScreen: { fr: 'Écran non conservé', en: 'Display not kept' },
  rcMn90: { fr: 'Dans les tables MN90', en: 'In the MN90 tables' },
  rcMn90Note: {
    fr: 'Lecture des tables MN90 (FFESSM) par le simulateur, à titre pédagogique ; les immersions consécutives sont regroupées.',
    en: 'The simulator’s reading of the MN90 tables (FFESSM), for teaching; consecutive immersions are merged.',
  },
  rcFooter: {
    fr: 'Simulation pédagogique : ne remplace ni une formation ni le manuel de l’ordinateur.',
    en: 'Teaching simulation: it replaces neither training nor the computer’s manual.',
  },
  kpInterrupted: {
    fr: 'Plongée interrompue par l’alerte de secours ({why}) : la simulation s’est arrêtée à cet instant, le récapitulatif s’arrête avec elle.',
    en: 'Dive cut short by the rescue alert ({why}): the simulation stopped at that moment, and the recap stops with it.',
  },
  logInterrupted: { fr: 'Plongée interrompue par l’alerte de secours', en: 'Dive cut short by the rescue alert' },
  rcInterrupted: { fr: 'Interrompue', en: 'Cut short' },
  kpNone: { fr: 'Aucune alerte : l’ordinateur n’a rien signalé.', en: 'No alert: the computer reported nothing.' },
  kpRapid: {
    fr: 'Remontée trop rapide : {rate} de {from} à {to} (au-delà de {max}, seuil pédagogique du simulateur). Déclenchez la procédure adaptée selon votre formation.',
    en: 'Ascent too fast: {rate} from {from} to {to} (above {max}, the simulator’s teaching threshold). Start the appropriate procedure according to your training.',
  },
  kpCeiling: { fr: 'Plafond de décompression franchi pendant {d} (plafond de l’ordinateur).', en: 'Decompression ceiling broken for {d} (the computer’s ceiling).' },
  kpMissed: {
    fr: 'Paliers manqués : à la sortie, un compartiment dépassait sa valeur M (SurfGF {gf}). Déclenchez la procédure adaptée selon votre formation.',
    en: 'Missed stops: on surfacing, a compartment was beyond its M-value (SurfGF {gf}). Start the appropriate procedure according to your training.',
  },
  kpDeco: { fr: 'Plongée avec paliers obligatoires (durée totale de remontée jusqu’à {tts} min).', en: 'Dive with mandatory stops (time to surface up to {tts} min).' },
  kpSafetyDone: { fr: 'Palier de sécurité effectué.', en: 'Safety stop completed.' },
  kpSafetyMissed: { fr: 'Palier de sécurité demandé par l’ordinateur mais non terminé.', en: 'Safety stop requested by the computer but not completed.' },
  kpLocked: { fr: 'L’ordinateur s’est verrouillé pendant cette plongée.', en: 'The computer locked itself during this dive.' },
  kpLowGas: { fr: 'Retour avec {p} dans le bloc, sous la réserve usuelle de {r}.', en: 'Back with {p} in the tank, below the usual {r} reserve.' },
  kpOutOfGas: { fr: 'Bloc vide pendant la plongée : panne d’air.', en: 'Tank empty during the dive: out of air.' },
  kpPpo2: { fr: 'ppO₂ trop élevée : la profondeur maximale d’utilisation du mélange a été dépassée.', en: 'ppO₂ too high: the mix’s maximum operating depth was exceeded.' },
  kpCns: { fr: 'Alerte de toxicité de l’oxygène (CNS).', en: 'Oxygen toxicity alert (CNS).' },
  kpAscent: { fr: 'Alarme de vitesse de remontée : {n} fois.', en: 'Ascent rate alarm: {n} time(s).' },
  kpRepetitive: {
    fr: 'Plongée successive : les tissus étaient encore chargés par la plongée précédente (intervalle {si}).',
    en: 'Repetitive dive: the tissues were still loaded from the previous dive (interval {si}).',
  },
  kpConsecutive: {
    fr: 'Plongée consécutive (moins de 15 min de surface) : elle prolonge la précédente.',
    en: 'Consecutive dive (under 15 min at the surface): it carries on the previous one.',
  },
  // Floating pressure gauge (app/spg.ts).
  spgClose: { fr: 'Remettre le manomètre à côté de l’ordinateur', en: 'Put the gauge back beside the computer' },
  spgFloatHelp: {
    fr: 'Glisser pour déplacer, coin en bas à droite pour redimensionner, toucher pour le remettre en place',
    en: 'Drag to move, bottom-right corner to resize, tap to put it back',
  },
  // Boat alongside at the surface (app/boat.ts): break on board, fresh tank, or carry on.
  boatAsk: { fr: 'Ohé ! Il vous reste {p}. Que faites-vous ?', en: 'Ahoy! You have {p} left. What will you do?' },
  boatBoard: { fr: 'Pause à bord', en: 'Break on board' },
  boatDur: { fr: 'Durée de la pause (intervalle surface)', en: 'Length of the break (surface interval)' },
  boatSwap: { fr: 'Repartir avec un bloc plein', en: 'Go again with a full tank' },
  boatStay: { fr: 'Continuer avec ce bloc', en: 'Carry on with this tank' },
  boatAboard: { fr: 'À bord : pause de {d}, plongée terminée. Bloc plein : {p}.', en: 'On board: {d} break, dive over. Full tank: {p}.' },
  boatAboardLeft: { fr: 'Encore {d}…', en: '{d} to go…' },
  boatBack: { fr: 'À l’eau ! Bonne plongée.', en: 'Back in the water! Enjoy your dive.' },
  boatSwapReply: { fr: 'Voilà un bloc plein : {p}.', en: 'Here is a full tank: {p}.' },
  boatSwapSame: { fr: 'Si vous redescendez dans les {m} min, la plongée continue.', en: 'Go back down within {m} min and the dive carries on.' },
  // Boat arriving after an ascent judged too fast (session.rapidAscent, same criterion as the rescue alert).
  boatRapid: {
    fr: 'Votre remontée était trop rapide : {rate} de {from} à {to} (au-delà de {max}). Déclenchez la procédure adaptée selon votre formation.',
    en: 'Your ascent was too fast: {rate} from {from} to {to} (above {max}). Start the appropriate procedure according to your training.',
  },
  boatStayReply: { fr: 'Pas de souci, bonne plongée !', en: 'No worries, enjoy your dive!' },
  alarms: { fr: 'Alarmes', en: 'Alarms' },
  none: { fr: 'aucune', en: 'none' },
  status: { fr: 'État', en: 'Status' },
  atSurface: { fr: 'En surface', en: 'At the surface' },
  diving: { fr: 'En plongée', en: 'Diving' },
  surfaceSince: { fr: 'Intervalle surface', en: 'Surface interval' },
  simClock: { fr: 'Horloge simulée', en: 'Simulated clock' },
  disclaimer: {
    fr: 'Outil pédagogique uniquement. Ne l’utilisez jamais pour planifier une vraie plongée. Les interfaces sont inspirées des modèles cités et peuvent en différer (affichage, comportements, valeurs) ; aucune affiliation avec leurs fabricants.',
    en: 'Educational tool only. Never use it to plan a real dive. Displays are inspired by the listed models and may differ from them (layout, behaviour, values); no affiliation with their manufacturers.',
  },
  captionExact: {
    fr: 'Interprétation non officielle de l’interface · algorithme public, valeurs pouvant différer de l’appareil réel',
    en: 'Unofficial interpretation of the display · public algorithm, values may differ from the real device',
  },
  captionApprox: {
    fr: 'Interprétation non officielle · algorithme propriétaire approché : les valeurs diffèrent de l’appareil réel',
    en: 'Unofficial interpretation · approximated proprietary algorithm: values differ from the real device',
  },
  captionApproxVariant: {
    fr: 'Interprétation non officielle · Bühlmann publié, mais l’appareil réel s’en écarte sans que le fabricant documente comment : les valeurs diffèrent',
    en: 'Unofficial interpretation · published Bühlmann, but the real device departs from it in an undocumented way: values differ',
  },
  introTitle: { fr: 'Avant de commencer', en: 'Before you start' },
  introEdu: {
    fr: 'Ce simulateur est un outil pédagogique. Ne l’utilisez jamais pour planifier ou conduire une vraie plongée : suivez votre formation, vos tables et le manuel de votre ordinateur.',
    en: 'This simulator is an educational tool. Never use it to plan or conduct a real dive: follow your training, your tables and your computer’s manual.',
  },
  introApprox: {
    fr: 'Les écrans sont des interprétations inspirées des modèles cités, pas des reproductions. Les ordinateurs marqués ≈ utilisent des algorithmes propriétaires non publiés, ou s’écartent sans explication de l’algorithme annoncé, et sont approchés ici : leurs valeurs (NDL, paliers…) diffèrent de celles de l’appareil réel.',
    en: 'Displays are interpretations inspired by the listed models, not reproductions. Computers marked ≈ use unpublished proprietary algorithms, or depart without explanation from the stated algorithm, and are approximated here: their values (NDL, stops…) differ from the real device.',
  },
  introBrands: {
    fr: 'Projet indépendant, sans affiliation avec les fabricants. Les noms de marques appartiennent à leurs propriétaires et ne servent qu’à identifier les modèles.',
    en: 'Independent project, not affiliated with the manufacturers. Brand names belong to their owners and are only used to identify the models.',
  },
  introInstructors: {
    fr: 'Encadrants : vous restez responsables de votre enseignement. Le simulateur illustre des principes ; il ne remplace ni le manuel de l’ordinateur réel de chaque élève, ni les procédures et tables de votre fédération. Vérifiez ce que vous présentez.',
    en: 'Instructors: you remain responsible for your teaching. The simulator illustrates principles; it does not replace the manual of each student’s real computer, nor your agency’s procedures and tables. Check what you present.',
  },
  termsLink: { fr: 'Conditions d’utilisation', en: 'Terms of use' },
  introOk: { fr: 'J’ai compris', en: 'I understand' },
  introTour: { fr: 'Visite guidée', en: 'Guided tour' },
  // Themes of the advanced settings
  grpDive: { fr: 'Plongée', en: 'Dive' },
  grpDeco: { fr: 'Algorithme et paliers', en: 'Algorithm and stops' },
  grpAlerts: { fr: 'Réglage des alertes', en: 'Alert settings' },
  grpSound: { fr: 'Sons et vibrations', en: 'Sounds and vibration' },
  grpDisplay: { fr: 'Affichage', en: 'Display' },
  miSimulated: { fr: 'Simulé d’après le manuel', en: 'Simulated from the manual' },
  miAssumed: { fr: 'Valeurs supposées ou déduites (le manuel ne les donne pas)', en: 'Assumed or deduced (not given by the manual)' },
  miMissing: { fr: 'Non simulé', en: 'Not simulated' },
  miCalibration: { fr: 'Calibrage de l’algorithme et sources', en: 'Algorithm calibration and sources' },
  miAlerts: { fr: 'Alertes réglables (valeurs en cours)', en: 'Configurable alerts (current values)' },
  miAlertsHint: { fr: 'Modifiables dans Réglages avancés › Réglage des alertes.', en: 'Change them in Advanced settings › Alert settings.' },
  grpAlertsHint: { fr: 'Alertes réglables sur l’appareil. Par défaut : les valeurs du manuel, ou supposées quand il ne les donne pas (voir ⓘ Détails de la simulation).', en: 'Alerts set on the device. Defaults: the manual’s values, or assumed when it does not give them (see ⓘ Simulation details).' },
  // Guided tour (src/ui/tour.ts, steps in main.ts)
  tourOpen: { fr: 'Comment s’en servir ?', en: 'How to use it?' },
  tourPrev: { fr: 'Précédent', en: 'Back' },
  tourNext: { fr: 'Suivant', en: 'Next' },
  tourDone: { fr: 'Terminer', en: 'Finish' },
  tourWelcomeT: { fr: 'Visite guidée', en: 'Guided tour' },
  tourWelcomeB: {
    fr: 'En quelques étapes : piloter la plongée, lire l’ordinateur, comparer les modèles, vous exercer. La simulation est en pause pendant la visite.<br><span class="muted">Naviguez avec les flèches ← → du clavier, quittez avec Échap.</span>',
    en: 'In a few steps: steering the dive, reading the computer, comparing models, practising. The simulation is paused during the tour.<br><span class="muted">Use the ← → arrow keys to navigate, Esc to leave.</span>',
  },
  tourComputerT: { fr: 'Choisir un ordinateur', en: 'Pick a computer' },
  tourComputerB: {
    fr: 'Choisissez le modèle simulé. <b>✓</b> : algorithme public (Bühlmann + facteurs de gradient) avec les paramètres publiés ; l’appareil réel peut s’en écarter. <b>≈</b> : algorithme propriétaire, ou variante non documentée, approché. Tous les ordinateurs suivent la même plongée : vous pouvez en changer à tout moment, même sous l’eau.',
    en: 'Choose the simulated model. <b>✓</b>: public algorithm (Bühlmann + gradient factors) with the published parameters; the real device may depart from it. <b>≈</b>: proprietary algorithm, or undocumented variant, approximated. All computers follow the same dive: you can switch at any time, even underwater.',
  },
  tourSceneT: { fr: 'La colonne d’eau', en: 'The water column' },
  tourSceneB: {
    fr: 'Cliquez ou touchez dans l’eau pour choisir une profondeur, ou glissez pour la faire varier : le plongeur s’y rend à la dernière vitesse choisie, puis s’y stabilise. Après 3 minutes en surface, la plongée est terminée et enregistrée dans le carnet.',
    en: 'Click or tap in the water to pick a depth, or drag to change it: the diver goes there at the last chosen speed, then stays there. After 3 minutes at the surface, the dive ends and is saved to the logbook.',
  },
  tourRateT: { fr: 'Vitesse de montée et de descente', en: 'Ascent and descent speed' },
  tourRateB: {
    fr: 'Les boutons reprennent les signes de plongée. ▲ « monter » et ▼ « descendre » (ou les flèches du clavier) : vitesse de montée ou de descente, par pas de 1 m/min. ■ « stabiliser, rester à ce niveau » (ou 0) : vitesse nulle. Une remontée trop rapide déclenche l’alarme de l’ordinateur, comme sur l’appareil réel.',
    en: 'The buttons show the diving hand signals. ▲ “go up” and ▼ “go down” (or the arrow keys): ascent or descent speed, in 1 m/min steps. ■ “level off, stay at this depth” (or 0): zero speed. Ascending too fast triggers the computer’s alarm, as on the real device.',
  },
  tourViewT: { fr: 'Vue 2D ou 3D', en: '2D or 3D view' },
  tourViewB: {
    fr: 'La vue 3D place le plongeur dans un décor (récif, épave, tombant) : glissez verticalement pour la profondeur, horizontalement pour tourner.',
    en: 'The 3D view puts the diver in a setting (reef, wreck, wall): drag vertically for depth, horizontally to turn.',
  },
  tourAlertHelpT: { fr: 'Les explications des alertes', en: 'Alert explanations' },
  tourAlertHelpB: {
    fr: 'Quand une alarme se déclenche, une bulle explique ce qui se passe et ce qu’il faut faire. Ce bouton passe de <b>bulles</b> à <b>bulles + pause</b> (la simulation s’arrête sur les alertes graves : remontée rapide, palier manqué, ppO₂…), puis à <b>désactivé</b>. Le temps accéléré revient à ×1 ; sur téléphone, un bandeau sous l’ordinateur résume l’alerte (« Pourquoi ? » ouvre la bulle). Chaque alerte est expliquée une fois par plongée, jamais pendant un exercice.',
    en: 'When an alarm goes off, a bubble explains what is happening and what to do. This button switches from <b>bubbles</b> to <b>bubbles + pause</b> (the simulation stops on serious alerts: fast ascent, missed stop, ppO₂…), then to <b>off</b>. Accelerated time goes back to ×1; on a phone, a banner under the computer sums up the alert (“Why?” opens the bubble). Each alert is explained once per dive, never during an exercise.',
  },
  tourDeviceT: { fr: 'L’écran de l’ordinateur', en: 'The computer display' },
  tourDeviceB: {
    fr: 'Il affiche ce que montrerait le modèle choisi : profondeur, durée, NDL, paliers… Survolez un <b>bouton</b> de l’ordinateur à la souris pour voir sa fonction ; maintenez-le pour un appui long. Les alarmes s’affichent juste en dessous.',
    en: 'It shows what the chosen model would display: depth, time, NDL, stops… Hover over one of the computer’s <b>buttons</b> with the mouse to see what it does; keep it pressed for a long press. Alarms are listed right below.',
  },
  tourProfileT: { fr: 'Profil de plongée', en: 'Dive profile' },
  tourProfileB: {
    fr: 'La profondeur et le plafond de décompression au fil du temps. Survolez la courbe pour lire les valeurs. Les <b>triangles</b> marquent les alertes de l’ordinateur : cliquez-en un pour son explication (aussi pour les plongées du carnet).',
    en: 'Depth and decompression ceiling over time. Hover over the curve to read the values. The <b>triangles</b> mark the computer’s alerts: click one for its explanation (logbook dives too).',
  },
  tourSettingsT: { fr: 'Réglages', en: 'Settings' },
  tourSettingsB: {
    fr: 'Le fond du site, les réglages de l’ordinateur choisi (écran…), le gaz, modifiable seulement en surface, et l’<b>alerte secours</b>, qui arrête la simulation en cas d’incident. Les <b>réglages avancés</b> regroupent d’abord la plongée (unités, bloc, consommation), puis les autres réglages de l’ordinateur (dont ses alertes de pression du bloc, réserve comprise) et l’émetteur.',
    en: 'The site depth, the chosen computer’s settings (display…), the gas, which can only be changed at the surface, and the <b>rescue alert</b>, which stops the simulation after an incident. <b>Advanced settings</b> hold the dive first (units, tank, consumption), then the computer’s other settings (including its tank pressure alerts and reserve) and the transmitter.',
  },
  tourTimeT: { fr: 'Le temps', en: 'Time' },
  tourTimeB: {
    fr: 'Sous la colonne d’eau, toujours accessibles : mettez en pause (Espace) ou accélérez le temps (touches + / −).',
    en: 'Under the water column, always at hand: pause (Space) or speed time up (+ / − keys).',
  },
  tourSurfaceT: { fr: 'Entre deux plongées', en: 'Between dives' },
  tourSurfaceB: {
    fr: 'Ajoutez une heure d’intervalle surface entre deux plongées, ou réinitialisez les tissus.',
    en: 'Add an hour of surface interval between two dives, or reset the tissues.',
  },
  tourCompareT: { fr: 'Comparer', en: 'Compare' },
  tourCompareB: {
    fr: 'Tous les ordinateurs calculent la même plongée : NDL, palier, durée totale de remontée et autonomie côte à côte. Cliquez sur une ligne pour passer sur cet ordinateur. C’est pédagogique : les différences sont expliquées, sans être absolument représentatives des appareils réels.',
    en: 'All computers compute the same dive: NDL, stop, time to surface and gas time side by side. Click a row to switch to that computer. It is educational: the differences are explained, without being fully representative of the real devices.',
  },
  tourTissuesT: { fr: 'Tissus', en: 'Tissues' },
  tourTissuesB: {
    fr: 'La saturation des 16 compartiments du modèle de Bühlmann, à la profondeur actuelle (GF99) ou en cas de remontée immédiate (SurfGF). Survolez une barre pour le détail.',
    en: 'The loading of the 16 Bühlmann compartments, at the current depth (GF99) or if you surfaced now (SurfGF). Hover over a bar for details.',
  },
  tourLogT: { fr: 'Carnet', en: 'Logbook' },
  tourLogB: {
    fr: 'Chaque plongée terminée y est enregistrée. Sur grand écran, cliquez sur une plongée pour revoir son profil. Les tissus restent chargés : la plongée suivante est une successive. Le bouton « Dessiner un profil » rejoue ou fait plonger un profil tracé point par point ; ✎ donne un nom à une plongée ; le bouton « Subsurface » (en test) rejoue une plongée de votre propre carnet Subsurface.',
    en: 'Every completed dive is saved here. On a large screen, click a dive to see its profile again. Tissues stay loaded: the next dive is a repetitive dive. The “Draw a profile” button replays or dives a profile drawn point by point; ✎ names a dive; the “Subsurface” button (beta) replays a dive from your own Subsurface logbook.',
  },
  tourExercisesT: { fr: 'Exercices', en: 'Exercises' },
  tourExercisesB: {
    fr: 'Des situations à provoquer pour observer la réaction de l’ordinateur : fin du temps sans palier, remontée trop rapide, palier de sécurité, paliers de décompression, palier manqué, profondeur maximale du mélange, plongée successive. Chaque exercice démarre dans une situation préparée, puis un bilan montre ce que l’ordinateur a signalé. Refaites-les avec d’autres modèles pour comparer leurs réactions ; les exercices réussis sont mémorisés.',
    en: 'Situations to provoke to watch how the computer reacts: end of the no-deco time, fast ascent, safety stop, decompression stops, missed stop, the gas’s maximum depth, repetitive dive. Each exercise starts from a prepared situation, then a debrief shows what the computer signalled. Do them again with other models to compare how they react; passed exercises are remembered.',
  },
  tourEndT: { fr: 'À vous de plonger !', en: 'Your turn to dive!' },
  tourEndB: {
    fr: 'Ce bouton ouvre l’aide, d’où vous pouvez relancer cette visite. Le bouton « À propos », en haut à droite, détaille les modèles simulés et leurs limites. Rappel : outil pédagogique, jamais pour planifier une vraie plongée.',
    en: 'This button opens the help, from which you can replay this tour. The “About” button, top right, details the simulated models and their limits. Reminder: educational tool, never for planning a real dive.',
  },
  about: { fr: 'À propos', en: 'About' },
  /** Install button (app/install.ts): Android / Chrome prompt, or the steps to follow on iPhone / iPad. */
  installBtn: { fr: 'Installer l’application', en: 'Install the app' },
  installTitle: { fr: 'Installer sur iPhone / iPad', en: 'Install on iPhone / iPad' },
  installIntro: {
    fr: 'Une fois installée, l’application fonctionne sans connexion. Sur iPhone et iPad, l’installation se fait depuis Safari :',
    en: 'Once installed, the app works without a connection. On iPhone and iPad, installation is done from Safari:',
  },
  installIosStep1: { fr: 'Ouvrez cette page dans Safari (pas dans une autre application).', en: 'Open this page in Safari (not in another app).' },
  installIosStep2: { fr: 'Touchez le bouton Partager (le carré avec une flèche vers le haut).', en: 'Tap the Share button (the square with an up arrow).' },
  installIosStep3: { fr: 'Choisissez « Sur l’écran d’accueil », puis « Ajouter ».', en: 'Choose “Add to Home Screen”, then “Add”.' },
  installIosNote: {
    fr: 'Ouvrez ensuite l’application depuis son icône, avec du réseau la première fois.',
    en: 'Then open the app from its icon, with a network connection the first time.',
  },
  mn90Btn: { fr: 'MN90', en: 'MN90' },
  mn90Name: { fr: 'Tables MN90 (FFESSM)', en: 'MN90 tables (FFESSM)' },
  mn90Out: { fr: 'Hors table', en: 'Out of tables' },
  mn90Algo: { fr: 'Tables MN90, à l’air', en: 'MN90 tables, air' },
  mn90Row: { fr: 'Lecture des tables MN90 pour la même plongée (profondeur maximale, durée depuis le début) : sans palier = minutes restantes avant la première ligne avec palier ; palier = premier palier de la ligne ; DTR à la place du TTS. Cliquer pour ouvrir les tables.', en: 'The MN90 tables read for the same dive (maximum depth, time since the start): no-stop = minutes left before the first line with a stop; stop = the line’s first stop; DTR instead of TTS. Click to open the tables.' },
  mn90Open: { fr: 'Tables MN90 : où vous en êtes dans la table (plongées successives et consécutives comprises)', en: 'MN90 tables: where you stand in the table (repetitive and consecutive dives included)' },
  soundOn: { fr: 'Sons des alarmes activés (cliquer pour couper)', en: 'Alarm sounds on (click to mute)' },
  tipsOn: { fr: 'Infobulles des boutons activées (cliquer pour les masquer)', en: 'Button tooltips on (click to hide them)' },
  tipsOff: { fr: 'Infobulles des boutons masquées (cliquer pour les afficher)', en: 'Button tooltips off (click to show them)' },
  soundOff: { fr: 'Sons des alarmes coupés (cliquer pour les activer)', en: 'Alarm sounds off (click to turn on)' },
  close: { fr: 'Fermer', en: 'Close' },
  aboutModels: { fr: 'Ordinateurs simulés', en: 'Simulated computers' },
  aboutModel: { fr: 'Modèle', en: 'Model' },
  aboutFidelity: { fr: 'Fidélité', en: 'Fidelity' },
  aboutModelsNote: {
    fr: 'Les algorithmes propriétaires (RGBM, ZH-L16 ADT MB, Pelagic Z+) ne sont pas publiés : ils sont approchés à partir de Bühlmann ZHL-16C (facteurs de gradient, tissus qui dégazent plus lentement qu’ils ne se chargent, pénalités des plongées successives), calibrés sur trois sortes de sources : les tables de temps sans palier des manuels ; les mesures faites en caisson sur les appareils réels par Deeply Safe Labs (fr.deeplysafelabs.com : Scubapro G2 et Luna 2.0, Mares Quad Air, Aqua Lung i100 et i300C pour Pelagic Z+ ; Shearwater Perdix 2 et Garmin Descent MK2 pour vérifier les modèles Bühlmann) ; les comparaisons de planificateurs publiées par divetable.info (Scubapro G2). Les sources, le calage obtenu et les écarts restants de chaque modèle sont dans « Détails de la simulation » (onglet Réglages). L’Aqualung i330R annonce Bühlmann ZHL-16C + GF mais s’en écarte d’une façon non documentée : il est simulé avec ses facteurs de gradient publiés, marqué ≈. De même, l’Azoth Systems Odyssey majore les plongées successives d’une façon non publiée, non simulée ici. Même quand l’algorithme est public (✓), l’appareil réel peut s’en écarter (arrondis, hypothèses de calcul, marges non documentées, firmware) : des écarts de quelques minutes sur les paliers sont normaux ; un écart constaté et documenté fait passer le modèle en ≈. Les écrans et les règles (alarmes, paliers, verrouillages…) s’inspirent des manuels utilisateurs publics de chaque modèle, sans les reproduire : disposition, couleurs, polices, textes, menus, comportements et valeurs peuvent différer, et seule une partie des fonctions est simulée. Le manuel officiel et l’appareil réel font foi.',
    en: 'Proprietary algorithms (RGBM, ZH-L16 ADT MB, Pelagic Z+) are unpublished: they are approximated from Bühlmann ZHL-16C (gradient factors, tissues off-gassing more slowly than they load, repetitive-dive penalties), calibrated on three kinds of sources: the no-stop time tables of the manuals; the chamber measurements made on the real computers by Deeply Safe Labs (fr.deeplysafelabs.com: Scubapro G2 and Luna 2.0, Mares Quad Air, Aqua Lung i100 and i300C for Pelagic Z+; Shearwater Perdix 2 and Garmin Descent MK2 to check the Bühlmann models); the planner comparisons published by divetable.info (Scubapro G2). The sources, the fit obtained and the remaining gaps of each model are in “Simulation details” (Settings tab). The Aqualung i330R states Bühlmann ZHL-16C + GF but departs from it in an undocumented way: it runs with its published gradient factors, marked ≈. Likewise, the Azoth Systems Odyssey adds an unpublished penalty to repetitive dives, not simulated here. Even when the algorithm is public (✓), the real device may depart from it (rounding, calculation assumptions, undocumented margins, firmware): stops differing by a few minutes are normal; a gap observed and documented moves the model to ≈. Displays and rules (alarms, stops, lockouts…) are inspired by each model’s public user manual without reproducing it: layout, colours, fonts, texts, menus, behaviour and values may differ, and only part of the features are simulated. The official manual and the real device prevail.',
  },
  aboutBrandsTitle: { fr: 'Marques et affiliation', en: 'Trademarks and affiliation' },
  aboutBrands: {
    fr: 'Ce projet est indépendant et n’est ni affilié, ni approuvé, ni sponsorisé par les fabricants cités. Aqualung, Aqua Lung, Azoth Systems, Odyssey, Shearwater, Perdix, Peregrine, Garmin, Descent, Suunto, EON Core, Zoop, Nautic, Mares, Puck, Quad, Genius, Sirius, Scubapro, Galileo, Luna, Cressi, Goa et Donatello sont des marques de leurs propriétaires respectifs ; elles sont citées uniquement pour identifier les modèles dont les interfaces sont inspirées. Aucun logo, code ou élément graphique des fabricants n’est inclus.',
    en: 'This project is independent and is not affiliated with, endorsed or sponsored by the manufacturers mentioned. Aqualung, Aqua Lung, Azoth Systems, Odyssey, Shearwater, Perdix, Peregrine, Garmin, Descent, Suunto, EON Core, Zoop, Nautic, Mares, Puck, Quad, Genius, Sirius, Scubapro, Galileo, Luna, Cressi, Goa and Donatello are trademarks of their respective owners; they are only mentioned to identify the models whose displays inspired this simulator. No manufacturer logo, code or artwork is included.',
  },
  aboutRemoval: {
    fr: 'Si vous représentez l’un de ces fabricants et souhaitez qu’un élément soit modifié ou retiré, écrivez à :',
    en: 'If you represent one of these manufacturers and would like something changed or removed, please write to:',
  },
  aboutInstructorsTitle: { fr: 'Pour les encadrants', en: 'For instructors' },
  aboutInstructors: {
    fr: 'Si vous utilisez ce simulateur en cours, vous restez responsable de votre enseignement. Il illustre des principes (saturation, paliers, réactions des ordinateurs) mais ne remplace ni le manuel de l’ordinateur réel de chaque élève, ni les procédures, tables et contenus de formation de votre fédération. Vérifiez ce que vous présentez dans le manuel officiel du modèle, et rappelez aux élèves que leur propre ordinateur peut se comporter autrement.',
    en: 'If you use this simulator in class, you remain responsible for your teaching. It illustrates principles (tissue loading, stops, how computers react) but does not replace the manual of each student’s real computer, nor your agency’s procedures, tables and training material. Check what you present against the model’s official manual, and remind students that their own computer may behave differently.',
  },
  termsTitle: { fr: 'Conditions d’utilisation', en: 'Terms of use' },
  termsUse: {
    fr: 'Usage prévu : découverte et enseignement de la plongée, uniquement. Ne l’utilisez jamais pour planifier, conduire ou vérifier une vraie plongée, ni pour choisir ou régler un équipement.',
    en: 'Intended use: learning and teaching diving, only. Never use it to plan, conduct or check a real dive, nor to choose or set up equipment.',
  },
  termsWarranty: {
    fr: 'Absence de garantie : le simulateur est fourni gratuitement, « tel quel », sans garantie d’exactitude, de complétude ni d’adéquation à un usage particulier (GNU AGPL v3, articles 15 et 16). Dans les limites permises par la loi, ses auteurs ne sauraient être tenus responsables de son utilisation.',
    en: 'No warranty: the simulator is provided free of charge, “as is”, with no warranty of accuracy, completeness or fitness for a particular purpose (GNU AGPL v3, sections 15 and 16). To the extent permitted by law, its authors cannot be held liable for its use.',
  },
  termsLimits: {
    fr: 'Limites connues : les algorithmes marqués ≈ sont approchés et leurs valeurs diffèrent de l’appareil réel ; même un algorithme public (✓) peut être appliqué autrement par l’appareil réel (arrondis, hypothèses de calcul, marges non documentées) ; les écrans sont des interprétations ; seule une partie des modes et des fonctions est simulée ; les tissus sont communs à tous les ordinateurs comparés, sauf pour les modèles approchés qui calculent avec leur propre variante (Scubapro, Mares RGBM, Pelagic Z+) ; les fabricants peuvent modifier leurs appareils sans que le simulateur suive. Le détail par modèle est dans « Détails de la simulation » (onglet Réglages).',
    en: 'Known limits: algorithms marked ≈ are approximated and their values differ from the real device; even a public algorithm (✓) may be applied differently by the real device (rounding, calculation assumptions, undocumented margins); displays are interpretations; only part of the modes and features is simulated; tissues are shared by every computer compared, except for the approximated models that compute with their own variant (Scubapro, Mares RGBM, Pelagic Z+); manufacturers may change their devices without the simulator following. Details per model are in “Simulation details” (Settings tab).',
  },
  termsMn90: {
    fr: 'Tables MN90 : transcription non officielle du livret FFESSM de juillet 2005, ni publiée ni approuvée par la FFESSM. Seul le livret fédéral fait foi.',
    en: 'MN90 tables: unofficial transcription of the FFESSM booklet of July 2005, neither published nor endorsed by the FFESSM. Only the federal booklet prevails.',
  },
  termsReport: {
    fr: 'Signaler une erreur : un écart avec un manuel ou un calcul erroné est corrigé dès que possible et noté dans le journal des corrections (CHANGELOG.md sur GitHub). Contact :',
    en: 'Report an error: a gap with a manual or a wrong calculation is fixed as soon as possible and recorded in the change log (CHANGELOG.md on GitHub). Contact:',
  },
  privacyTitle: { fr: 'Confidentialité', en: 'Privacy' },
  privacyText: {
    fr: 'Le simulateur compte les visites de façon anonyme avec GoatCounter, sans cookie ni identifiant : seuls la page, le pays, la langue, la taille d’écran et le navigateur sont comptés, sans adresse IP conservée, et jamais le contenu de vos plongées ni de vos réglages. Ces statistiques ne servent qu’à connaître l’audience. Vous pouvez les désactiver ci-dessous.',
    en: 'The simulator counts visits anonymously with GoatCounter, with no cookie or identifier: only the page, country, language, screen size and browser are counted, with no IP address kept, and never the content of your dives or settings. These statistics are only used to measure the audience. You can turn them off below.',
  },
  privacyToggle: { fr: 'Autoriser la mesure d’audience anonyme', en: 'Allow anonymous audience measurement' },
  aboutSource: { fr: 'Code source :', en: 'Source code:' },
  helpSource: { fr: 'Code source, suggestions et signalements sur GitHub :', en: 'Source code, suggestions and issues on GitHub:' },
  aboutDiverModel: {
    fr: 'Plongeur de la vue 3D : « Diver » par ucdavisterc, sous licence CC BY 4.0 (bras immobiles, mains croisées devant serrant les avant-bras) :',
    en: '3D view diver: “Diver” by ucdavisterc, under the CC BY 4.0 licence (arms still, hands crossed in front gripping the forearms):',
  },
  aboutLicenceTitle: { fr: 'Licence et responsabilité', en: 'Licence and liability' },
  aboutLicence: {
    fr: '© 2026 Antoine ALEXANDRE (Antjac). Logiciel libre sous licence GNU AGPL v3 : utilisation libre pour tous ; toute version modifiée, même mise en ligne, doit publier son code source sous la même licence. Fourni « tel quel », sans aucune garantie. Les calculs sont des approximations. Les auteurs ne sauraient être tenus responsables de son utilisation.',
    en: '© 2026 Antoine ALEXANDRE (Antjac). Free software under the GNU AGPL v3 licence: free to use for everyone; any modified version, including one put online, must publish its source code under the same licence. Provided “as is”, without any warranty. Calculations are approximations. The authors cannot be held liable for its use.',
  },
  target: { fr: 'Cible', en: 'Target' },
  ascentRate: { fr: 'Vitesse verticale', en: 'Vertical speed' },
  // Alarm names
  ASCENT: { fr: 'Vitesse de remontée trop élevée', en: 'Ascent rate too fast' },
  ASCENT_WARN: { fr: 'Vitesse de remontée proche de la limite', en: 'Ascent rate near the limit' },
  CEILING: { fr: 'Plafond de déco dépassé (palier manqué)', en: 'Deco ceiling violated (missed stop)' },
  PPO2_HIGH: { fr: 'ppO₂ trop élevée', en: 'ppO₂ too high' },
  PPO2_LOW_WARN: { fr: 'ppO₂ basse', en: 'ppO₂ low' },
  CNS: { fr: 'CNS élevé', en: 'High CNS' },
  NDL_LOW: { fr: 'Limite sans palier proche', en: 'No-deco limit close' },
  DECO: { fr: 'Paliers obligatoires', en: 'Mandatory stops' },
  SAFETY_STOP: { fr: 'Palier de sécurité', en: 'Safety stop' },
  LOCKED: { fr: 'Ordinateur verrouillé (violation de déco)', en: 'Computer locked (deco violation)' },
  // Alert explanations (app/alertHelp.ts): what happens and what to do, for every computer. What a
  // given model does on top (lock, penalties…) comes from its own alertHelp().
  ahOff: { fr: 'Explications des alertes désactivées (cliquer pour les afficher dans une bulle)', en: 'Alert explanations off (click to show them in a bubble)' },
  ahBubble: { fr: 'Explications des alertes affichées dans une bulle (cliquer pour aussi mettre en pause sur les alertes graves)', en: 'Alert explanations shown in a bubble (click to also pause on serious alerts)' },
  ahPause: { fr: 'Explications des alertes, avec pause sur les alertes graves (cliquer pour les désactiver)', en: 'Alert explanations, pausing on serious alerts (click to turn them off)' },
  ahWhatT: { fr: 'Ce qui se passe', en: 'What is happening' },
  ahDoT: { fr: 'Que faire', en: 'What to do' },
  ahOnModel: { fr: 'Sur cet ordinateur', en: 'On this computer' },
  ahPaused: { fr: 'Alerte grave : la simulation est en pause.', en: 'Serious alert: the simulation is paused.' },
  ahNote: {
    fr: 'Conseils généraux de formation : sur un vrai appareil, suivez son manuel et les consignes de votre moniteur.',
    en: 'General training advice: on a real device, follow its manual and your instructor’s guidance.',
  },
  ahMute: { fr: 'Ne plus expliquer cette alerte', en: 'Don’t explain this alert again' },
  ahOk: { fr: 'Compris', en: 'Got it' },
  ahSlowed: { fr: 'Le temps est revenu à ×1 pour vous laisser réagir.', en: 'Time is back to ×1 to give you time to react.' },
  ahPausedRead: { fr: 'Simulation en pause le temps de lire.', en: 'Simulation paused while you read.' },
  ahWhy: { fr: 'Pourquoi ?', en: 'Why?' },
  ahBannerClose: { fr: 'Masquer', en: 'Hide' },
  ahResume: { fr: 'Reprendre la plongée', en: 'Resume the dive' },
  ahProfileHint: { fr: 'Cliquer pour l’explication', en: 'Click for the explanation' },
  ahAt: { fr: 'à', en: 'at' },
  ahWhat_ASCENT: {
    fr: 'Vous remontez plus vite que la vitesse maximale admise par l’ordinateur (souvent 9 à 10 m/min, parfois moins près de la surface). L’azote dissous dans les tissus risque de former des bulles : c’est la première cause d’accident de décompression.',
    en: 'You are ascending faster than the maximum rate the computer allows (often 9 to 10 m/min, sometimes less near the surface). The nitrogen dissolved in the tissues may form bubbles: the leading cause of decompression sickness.',
  },
  ahDo_ASCENT: {
    fr: 'Ralentissez immédiatement, stabilisez-vous quelques instants, puis reprenez la remontée à la vitesse indiquée. Selon le modèle, une remontée trop rapide peut ajouter un palier ou une pénalité.',
    en: 'Slow down at once, hold your depth for a moment, then resume the ascent at the indicated rate. Depending on the model, a fast ascent may add a stop or a penalty.',
  },
  ahWhat_ASCENT_WARN: {
    fr: 'Votre vitesse de remontée approche de la limite admise par l’ordinateur.',
    en: 'Your ascent rate is close to the limit the computer allows.',
  },
  ahDo_ASCENT_WARN: {
    fr: 'Ralentissez un peu : une remontée lente et régulière, surtout dans les derniers mètres, limite la formation de bulles.',
    en: 'Slow down a little: a slow, steady ascent, especially in the last metres, limits bubble formation.',
  },
  ahWhat_CEILING: {
    fr: 'Vous êtes au-dessus de la profondeur du palier obligatoire (ou du plafond de décompression). Vos tissus contiennent trop d’azote pour une pression aussi faible : le risque d’accident de décompression augmente.',
    en: 'You are shallower than the mandatory stop depth (or the decompression ceiling). Your tissues hold too much nitrogen for such a low pressure: the risk of decompression sickness rises.',
  },
  ahDo_CEILING: {
    fr: 'Redescendez sans attendre sous la profondeur du palier affichée et effectuez tous les paliers. Selon le modèle, rester trop longtemps au-dessus peut ajouter une pénalité ou verrouiller l’ordinateur pendant 24 à 48 h. Après la plongée, surveillez l’apparition de symptômes.',
    en: 'Go back down below the displayed stop depth at once and complete every stop. Depending on the model, staying above it too long may add a penalty or lock the computer for 24 to 48 h. After the dive, watch for symptoms.',
  },
  ahWhat_PPO2_HIGH: {
    fr: 'La pression partielle d’oxygène du gaz respiré dépasse la limite (1,6 bar au plus). Au-delà, l’oxygène devient toxique pour le système nerveux : une crise convulsive sous l’eau peut entraîner la noyade.',
    en: 'The oxygen partial pressure of the gas breathed is above the limit (1.6 bar at most). Beyond it oxygen becomes toxic to the nervous system: a seizure underwater can lead to drowning.',
  },
  ahDo_PPO2_HIGH: {
    fr: 'Remontez au-dessus de la profondeur maximale d’utilisation (MOD) de votre gaz. Vérifiez que vous respirez le bon gaz (un gaz de déco trop riche pris trop profond, par exemple).',
    en: 'Ascend above the maximum operating depth (MOD) of your gas. Check that you are breathing the right gas (e.g. a rich deco gas switched to too deep).',
  },
  ahWhat_CNS: {
    fr: 'La toxicité de l’oxygène accumulée sur le système nerveux (CNS) atteint 80 % de la limite admise.',
    en: 'The oxygen toxicity accumulated on the nervous system (CNS) has reached 80 % of the allowed limit.',
  },
  ahDo_CNS: {
    fr: 'Réduisez l’exposition : remontez moins profond et terminez la plongée en respectant les paliers. Attendez un intervalle de surface suffisant avant de replonger (le CNS diminue de moitié en 90 min environ).',
    en: 'Reduce the exposure: move shallower and end the dive with the stops. Wait for a long enough surface interval before diving again (CNS halves in about 90 min).',
  },
  ahWhat_NDL_LOW: {
    fr: 'Il ne reste que quelques minutes avant la limite sans palier : au-delà, la remontée directe ne sera plus permise et des paliers deviendront obligatoires.',
    en: 'Only a few minutes are left before the no-decompression limit: beyond it, a direct ascent is no longer allowed and stops become mandatory.',
  },
  ahDo_NDL_LOW: {
    fr: 'Si vous ne prévoyez pas de paliers, commencez à remonter : quelques mètres plus haut, la limite s’allonge.',
    en: 'If you did not plan stops, start ascending: a few metres shallower, the limit gets longer.',
  },
  ahWhat_DECO: {
    fr: 'Vous avez dépassé la limite sans palier : vous ne pouvez plus remonter directement en surface. L’ordinateur affiche la profondeur et la durée du premier palier, et la durée totale de remontée (TTS, DTR…).',
    en: 'You went past the no-decompression limit: you can no longer ascend straight to the surface. The computer shows the depth and duration of the first stop, and the total ascent time (TTS, DTR…).',
  },
  ahDo_DECO: {
    fr: 'Vérifiez que votre gaz suffit pour la remontée et les paliers. Remontez à la vitesse indiquée jusqu’au palier, restez juste sous sa profondeur jusqu’à la fin, puis passez au suivant. Ne remontez jamais au-dessus du palier.',
    en: 'Check that your gas is enough for the ascent and the stops. Ascend at the indicated rate to the stop, stay just below its depth until it ends, then move to the next one. Never go above the stop.',
  },
  ahWhat_LOCKED: {
    fr: 'L’ordinateur a constaté une violation grave (palier manqué le plus souvent). Il ne calcule plus de décompression fiable : il passe en mode profondimètre ou se bloque pendant 24 à 48 h selon le modèle.',
    en: 'The computer detected a serious violation (most often a missed stop). It no longer computes a reliable decompression: it switches to gauge mode or locks for 24 to 48 h depending on the model.',
  },
  ahDo_LOCKED: {
    fr: 'Encore sous l’eau : remontez lentement et faites des paliers de prudence aussi longs que votre gaz le permet. En surface : ne replongez pas avant la fin du verrouillage, surveillez les symptômes et, au moindre doute, respirez de l’oxygène et appelez les secours.',
    en: 'Still underwater: ascend slowly and make precautionary stops as long as your gas allows. At the surface: do not dive again before the lock ends, watch for symptoms and, if in doubt, breathe oxygen and call for help.',
  },
  ahWhat_LOW_GAS: {
    fr: 'La pression du bloc a atteint la réserve : le gaz restant est prévu pour la remontée, les paliers et un éventuel incident.',
    en: 'The tank pressure has reached the reserve: the gas left is meant for the ascent, the stops and a possible incident.',
  },
  ahDo_LOW_GAS: {
    fr: 'Prévenez votre binôme et commencez la remontée, sans oublier les paliers. La consommation augmente avec la profondeur et l’effort.',
    en: 'Tell your buddy and start the ascent, stops included. Gas use rises with depth and effort.',
  },
  ahWhat_OUT_OF_GAS: {
    fr: 'Le bloc est vide : vous ne pouvez plus respirer sur votre détendeur.',
    en: 'The tank is empty: you can no longer breathe from your regulator.',
  },
  ahDo_OUT_OF_GAS: {
    fr: 'Faites le signe « panne d’air » à votre binôme et respirez sur sa source de secours (octopus), puis remontez ensemble, sans dépasser la vitesse de remontée. Sans binôme à portée : remontée d’urgence en expirant en continu.',
    en: 'Give your buddy the out-of-air signal and breathe from their alternate air source, then ascend together without exceeding the ascent rate. With no buddy at hand: emergency ascent, exhaling all the way.',
  },
  ahWhat_STAGE_EMPTY: {
    fr: 'Le bloc relais du gaz de déco est vide : vous respirez de nouveau le gaz du bloc principal.',
    en: 'The stage tank of the deco gas is empty: you are breathing the main tank’s gas again.',
  },
  ahDo_STAGE_EMPTY: {
    fr: 'Vérifiez que l’ordinateur calcule avec le gaz réellement respiré : les paliers s’allongent sans le gaz de déco. Gardez assez de gaz principal pour les terminer.',
    en: 'Check that the computer computes with the gas actually breathed: the stops get longer without the deco gas. Keep enough main gas to complete them.',
  },
  help: { fr: 'Aide', en: 'Help' },
  // Help window (app/help.ts): one section per feature, HTML allowed.
  hIntro: {
    fr: 'Pour découvrir l’interface pas à pas, suivez la visite guidée. Les rubriques ci-dessous détaillent chaque fonction. Les conditions d’utilisation, les modèles simulés et le contact sont dans « À propos ».',
    en: 'To discover the interface step by step, take the guided tour. The sections below detail each feature. The terms of use, the simulated models and the contact are in “About”.',
  },
  hTour: { fr: 'Lancer la visite guidée', en: 'Start the guided tour' },
  hContents: { fr: 'Sommaire', en: 'Contents' },
  hStartT: { fr: 'Premiers pas', en: 'Getting started' },
  hStartB: {
    fr: '<p>Le simulateur montre comment des ordinateurs de plongée réagissent à une même plongée. Le temps s’écoule en continu. Touchez ou cliquez dans la colonne d’eau pour choisir une profondeur : le plongeur s’y rend à une vitesse réaliste, puis s’y stabilise. Après 3 minutes en surface, la plongée est terminée et enregistrée dans le carnet ; les tissus restent chargés, la plongée suivante est une successive.</p><p>L’ordinateur se choisit dans la liste en haut, à tout moment, même sous l’eau : tous suivent la même plongée. <b>✓</b> : algorithme public (Bühlmann + facteurs de gradient) ; <b>≈</b> : algorithme propriétaire, approché. Outil pédagogique : jamais pour planifier une vraie plongée.</p>',
    en: '<p>The simulator shows how dive computers react to the same dive. Time runs continuously. Tap or click in the water column to pick a depth: the diver goes there at a realistic speed, then stays there. After 3 minutes at the surface the dive ends and is saved to the logbook; tissues stay loaded, so the next dive is a repetitive dive.</p><p>Pick the computer in the list at the top, at any time, even underwater: they all follow the same dive. <b>✓</b>: public algorithm (Bühlmann + gradient factors); <b>≈</b>: proprietary algorithm, approximated. Educational tool: never for planning a real dive.</p>',
  },
  hControlsT: { fr: 'Commandes et clavier', en: 'Controls and keyboard' },
  hControlsB: {
    fr: '<ul><li><b>Profondeur</b> : toucher, cliquer ou glisser dans l’eau, ou la molette.</li><li><b>Vitesse</b> : boutons « monter » et « descendre » (signes de plongée) ou flèches <kbd>↑</kbd> <kbd>↓</kbd>, par pas de 1 m/min ; « stabiliser », <kbd>0</kbd> ou <kbd>Entrée</kbd> pour rester à ce niveau. Une remontée trop rapide déclenche l’alarme de l’ordinateur.</li><li><b>Temps</b> : pause (<kbd>Espace</kbd>) et vitesse de ×1 à ×300 (<kbd>+</kbd> <kbd>−</kbd>), dans la barre sous la colonne d’eau.</li><li><b>Grand écran</b> : glissez les bords entre les volets pour les redimensionner, double-clic pour revenir à la taille par défaut.</li></ul>',
    en: '<ul><li><b>Depth</b>: tap, click or drag in the water, or use the mouse wheel.</li><li><b>Speed</b>: the “go up” and “go down” buttons (diving hand signals) or the <kbd>↑</kbd> <kbd>↓</kbd> keys, in 1 m/min steps; “level off”, <kbd>0</kbd> or <kbd>Enter</kbd> to stay at this depth. Ascending too fast triggers the computer’s alarm.</li><li><b>Time</b>: pause (<kbd>Space</kbd>) and speed from ×1 to ×300 (<kbd>+</kbd> <kbd>−</kbd>), in the bar under the water column.</li><li><b>Large screen</b>: drag the edges between the panes to resize them, double-click to go back to the default size.</li></ul>',
  },
  hDeviceT: { fr: 'L’ordinateur', en: 'The computer' },
  hDeviceB: {
    fr: '<p>Ses boutons se cliquent ; maintenez-les pour un appui long quand le modèle en a un. Au survol, une infobulle donne la fonction réelle du bouton en plongée, d’après le manuel, et ce qui n’est pas simulé ; un bouton grisé n’a aucune fonction simulée (💬 affiche ou masque ces infobulles). Le manomètre à côté s’ouvre d’un toucher en fenêtre flottante, que l’on peut déplacer et redimensionner.</p><p>« ⓘ Détails de la simulation » (onglet Réglages) dit ce qui est simulé d’après le manuel, ce qui est supposé et ce qui ne l’est pas.</p>',
    en: '<p>Its buttons can be clicked; hold them for a long press when the model has one. On hover, a tooltip gives the button’s real function during the dive, from the manual, and what is not simulated; a greyed-out button has no simulated function (💬 shows or hides these tooltips). The pressure gauge beside it opens with a tap as a floating window that can be moved and resized.</p><p>“ⓘ Simulation details” (Settings tab) tells what is simulated from the manual, what is assumed and what is not simulated.</p>',
  },
  hAlertsT: { fr: 'Alertes et sons', en: 'Alerts and sounds' },
  hAlertsB: {
    fr: '<p><b>🎓</b> explique les alertes : une bulle dit ce qui se passe et ce qu’il faut faire. Le bouton passe de « bulles » à « bulles + pause » (la simulation s’arrête sur les alertes graves), puis à « désactivé ». Sur le profil, des triangles marquent les alertes de l’ordinateur : cliquez-en un pour son explication.</p><p><b>🔇 / 🔊</b> coupe ou active les sons des alarmes, joués comme le décrit le manuel de chaque modèle (bips, vibrations). Les alertes réglables sur l’appareil (profondeur, durée, réserve…) sont dans Réglages avancés › Réglage des alertes.</p>',
    en: '<p><b>🎓</b> explains alerts: a bubble says what is happening and what to do. The button switches from “bubbles” to “bubbles + pause” (the simulation stops on serious alerts), then to “off”. On the profile, triangles mark the computer’s alerts: click one for its explanation.</p><p><b>🔇 / 🔊</b> mutes or turns on alarm sounds, played as each model’s manual describes them (beeps, vibrations). The alerts that can be set on the device (depth, time, reserve…) are in Advanced settings › Alert settings.</p>',
  },
  hTabsT: { fr: 'Les onglets', en: 'The tabs' },
  hTabsB: {
    fr: '<ul><li><b>Réglages</b> : fond du site, réglages de l’ordinateur, gaz (modifiable en surface), alerte secours ; dans les réglages avancés, unités, bloc, consommation, gaz de déco, émetteur et alertes de l’ordinateur. En bas, « Intervalle surface +1 h » et « Réinitialiser » (tissus remis à zéro).</li><li><b>Comparer</b> : NDL, palier, durée de remontée et autonomie de tous les ordinateurs côte à côte, et la lecture des tables MN90 ; un clic sur une ligne passe sur cet ordinateur. À but pédagogique : la comparaison explique les différences de décompression entre les ordinateurs, sans être absolument représentative des appareils réels (algorithmes souvent approchés, ≈) ; elle ne sert ni à choisir un ordinateur ni à planifier une plongée.</li><li><b>Tissus</b> : la saturation des 16 compartiments du modèle de Bühlmann (GF99, SurfGF).</li><li><b>Carnet</b> et <b>Exercices</b> : voir plus bas.</li></ul>',
    en: '<ul><li><b>Settings</b>: site depth, computer settings, gas (can be changed at the surface), rescue alert; in the advanced settings, units, tank, breathing rate, deco gases, transmitter and the computer’s alerts. At the bottom, “Surface interval +1 h” and “Reset” (tissues cleared).</li><li><b>Compare</b>: NDL, stop, time to surface and gas time of every computer side by side, and the MN90 tables reading; click a row to switch to that computer. For educational purposes: the comparison explains the differences in decompression between computers, without being fully representative of the real devices (algorithms often approximated, ≈); it is not for choosing a computer or planning a dive.</li><li><b>Tissues</b>: the loading of the 16 compartments of the Bühlmann model (GF99, SurfGF).</li><li><b>Logbook</b> and <b>Exercises</b>: see below.</li></ul>',
  },
  hSurfaceT: { fr: 'Surface et plongées successives', en: 'Surface and repetitive dives' },
  hSurfaceB: {
    fr: '<p>Le bloc n’est pas rempli tout seul. En surface au cours d’une plongée, un bateau propose trois choix : <b>Pause à bord</b> (de 15 min à 4 h, puis un bloc plein ; la descente suivante est une nouvelle plongée), <b>Repartir avec un bloc plein</b> (redescendre dans les 3 minutes poursuit la même plongée) ou <b>Continuer avec ce bloc</b>. Le carnet indique le type de chaque plongée : consécutive (moins de 15 min d’intervalle), successive (moins de 12 h) ou simple.</p>',
    en: '<p>The tank is not refilled by itself. At the surface during a dive, a boat offers three choices: <b>Break on board</b> (15 min to 4 h, then a full tank; the next descent is a new dive), <b>Go again with a full tank</b> (going back down within 3 minutes carries on the same dive) or <b>Carry on with this tank</b>. The logbook shows each dive’s type: consecutive (under 15 min interval), repetitive (under 12 h) or single.</p>',
  },
  hGasT: { fr: 'Plusieurs gaz', en: 'Several gases' },
  hGasB: {
    fr: '<p>Les réglages avancés permettent d’emporter jusqu’à deux gaz de décompression (nitrox de 40 à 80 % ou oxygène) en blocs relais. On change de gaz avec les boutons de l’ordinateur affiché, selon la procédure de son manuel ; le changement vaut pour tous les ordinateurs comparés. Seuls les ordinateurs multigaz en tiennent compte, certains après activation d’une option dans leurs réglages.</p>',
    en: '<p>The advanced settings let you carry up to two decompression gases (nitrox from 40 to 80 % or oxygen) in stage tanks. Gases are switched with the buttons of the computer shown, following its manual’s procedure; the switch applies to every computer compared. Only multi-gas computers take them into account, some once an option is turned on in their settings.</p>',
  },
  hLogT: { fr: 'Carnet, récapitulatif et replay', en: 'Logbook, recap and replay' },
  hLogB: {
    fr: '<p>Chaque plongée terminée est enregistrée dans le navigateur ; le bouton ✎ de la colonne Nom lui donne un nom (<kbd>Entrée</kbd> pour valider, <kbd>Échap</kbd> pour annuler, vide pour l’effacer). Le <b>récapitulatif</b>, ouvert à la fin de la plongée ou par le bouton en bout de ligne, la résume sur une fiche imprimable, avec l’écran de l’ordinateur à chaque alerte.</p><p>Le bouton <b>replay</b> rejoue une plongée sur n’importe quel ordinateur ; mettre en pause sous l’eau rejoue aussi la plongée en cours. Dans le replay : <kbd>←</kbd> <kbd>→</kbd> pour 10 s (avec <kbd>Maj</kbd> : 1 min), <kbd>Début</kbd> <kbd>Fin</kbd>, alerte précédente ou suivante, clic sur le profil pour aller à un instant, <kbd>Échap</kbd> pour quitter.</p><p><b>Exporter</b> enregistre le carnet, la configuration et les exercices réussis dans un fichier ; <b>Importer…</b> les reprend dans un autre navigateur.</p>',
    en: '<p>Every completed dive is saved in the browser; the ✎ button of the Name column names it (<kbd>Enter</kbd> to confirm, <kbd>Esc</kbd> to cancel, empty to remove it). The <b>recap</b>, opened at the end of the dive or with the button at the end of its row, sums it up on a printable sheet, with the computer’s display at each alert.</p><p>The <b>replay</b> button plays a dive again on any computer; pausing underwater also replays the dive in progress. In the replay: <kbd>←</kbd> <kbd>→</kbd> for 10 s (with <kbd>Shift</kbd>: 1 min), <kbd>Home</kbd> <kbd>End</kbd>, previous or next alert, click on the profile to go to a moment, <kbd>Esc</kbd> to leave.</p><p><b>Export</b> saves the logbook, the configuration and the passed exercises to a file; <b>Import…</b> brings them into another browser.</p>',
  },
  hDrawT: { fr: 'Dessiner un profil', en: 'Drawing a profile' },
  hDrawB: {
    fr: '<p>Carnet › <b>Dessiner un profil…</b> : placez des points sur un graphique profondeur / temps (toucher pour ajouter, glisser pour déplacer, ou saisir les valeurs du point choisi), puis :</p><ul><li><b>Rejouer</b> : le profil est joué sur des ordinateurs remis à zéro, hors carnet, avec le gaz principal, le bloc, la consommation et l’émetteur des Réglages. Changez d’ordinateur pendant le replay pour comparer leurs réactions au même profil.</li><li><b>Plonger ce profil</b> (en surface entre deux plongées) : le plongeur le suit maintenant, avec ses tissus, son bloc et ses gaz (les gaz de déco se changent avec les boutons de l’ordinateur). La plongée est enregistrée dans le carnet, avec récapitulatif et replay, et la suivante est une successive. « Reprendre la main » rend les commandes au plongeur là où il est.</li><li><b>Enregistrer dans le carnet</b> : la même chose d’un coup, sans afficher la plongée ; les alertes de l’ordinateur affiché sont relevées pour le récapitulatif, sans bulles ni sons. Les gaz de déco ne sont pas changés.</li></ul><p>Dans les deux cas le profil est suivi tel quel : un palier absent du dessin est un palier manqué. Ce n’est pas un outil de planification.</p>',
    en: '<p>Logbook › <b>Draw a profile…</b>: place points on a depth / time chart (tap to add, drag to move, or type the values of the selected point), then:</p><ul><li><b>Replay</b>: the profile is played on reset computers, outside the logbook, with the main gas, tank, breathing rate and transmitter of the Settings. Switch computers during the replay to compare how they react to the same profile.</li><li><b>Dive this profile</b> (at the surface between dives): the diver follows it now, with their tissues, tank and gases (deco gases are switched with the computer’s buttons). The dive is saved to the logbook, with recap and replay, and the next one is a repetitive dive. “Take back control” gives the controls back to the diver where they are.</li><li><b>Save to the logbook</b>: the same at once, without showing the dive; the shown computer’s alerts are noted for the recap, without bubbles or sounds. Deco gases are not switched.</li></ul><p>Either way the profile is followed as drawn: a stop missing from the drawing is a missed stop. It is not a planning tool.</p>',
  },
  hSsT: { fr: 'Revoir ses plongées Subsurface (fonction en test)', en: 'Replaying your Subsurface dives (experimental)' },
  hSsB: {
    fr: '<p>Carnet › <b>Subsurface…</b> ouvre un fichier .ssrf et rejoue la plongée choisie, avec l’ordinateur qui l’a enregistrée s’il est simulé (ses réglages ne sont pas dans le fichier : vérifiez-les). Le fichier est lu dans le navigateur, rien n’est envoyé.</p><p><b>Cette fonction sert à rejouer un profil, en aucun cas à comparer des modèles de désaturation ou à juger un ordinateur.</b> La plupart des algorithmes du simulateur sont approchés (≈) et des écarts avec l’appareil réel sont probables ; les réglages de l’ordinateur ne sont pas dans le fichier.</p><p>Le résultat est le calcul du simulateur, et non ce que votre ordinateur a affiché. Le temps restant sur la bouteille (RBT) n’a été comparé que sur les plongées d’un seul Scubapro G2, et la décompression pas du tout sur des plongées réelles. Les essais en caisson du G2 montrent des paliers simulés parfois plus courts que les siens en plongées successives. L’adaptation de la décompression à l’effort n’est pas simulée.</p>',
    en: '<p>Logbook › <b>Subsurface…</b> opens a .ssrf file and replays the chosen dive, on the computer that recorded it if it is simulated (its settings are not in the file: check them). The file is read in the browser, nothing is sent.</p><p><b>This feature is for replaying a profile, never for comparing decompression models or judging a computer.</b> Most of the simulator’s algorithms are approximated (≈) and differences with the real device are likely; the computer’s settings are not in the file.</p><p>The result is the simulator’s calculation, not what your computer showed. The remaining bottom time (RBT) has only been compared on the dives of a single Scubapro G2, and decompression not at all on real dives. The G2 chamber tests show simulated stops sometimes shorter than its own on repetitive dives. The adaptation of decompression to workload is not simulated.</p>',
  },
  hExT: { fr: 'Exercices', en: 'Exercises' },
  hExB: {
    fr: '<p>Des situations à provoquer pour observer la réaction de l’ordinateur choisi : fin du temps sans palier, remontée trop rapide, palier de sécurité, paliers de décompression, palier manqué, profondeur maximale du mélange, plongée successive, passage sur un gaz de déco (ordinateurs multigaz). Chaque exercice démarre en pause dans une situation décrite, puis un bilan montre ce que l’ordinateur a signalé et ce que disent ses règles. Les exercices réussis sont mémorisés par ordinateur : refaites-les avec un autre modèle pour comparer.</p>',
    en: '<p>Situations to provoke to watch how the chosen computer reacts: end of the no-deco time, fast ascent, safety stop, decompression stops, missed stop, the gas’s maximum depth, repetitive dive, switching to a deco gas (multi-gas computers). Each exercise starts paused in a described situation, then a debrief shows what the computer signalled and what its rules say. Passed exercises are remembered per computer: do them again with another model to compare.</p>',
  },
  hMn90T: { fr: 'Tables MN90', en: 'MN90 tables' },
  hMn90B: {
    fr: '<p>Le bouton <b>MN90</b> de l’en-tête ouvre les tables fédérales à l’air (transcription non officielle du livret FFESSM de juillet 2005) et montre où en est le plongeur, page par page (◀ ▶ ou flèches du clavier) : la plongée, puis chaque table lue, la valeur lue en surbrillance. La plongée est en pause tant que les tables sont ouvertes.</p>',
    en: '<p>The <b>MN90</b> button in the header opens the federal air tables (unofficial transcription of the FFESSM booklet of July 2005) and shows where the diver stands, page by page (◀ ▶ or the arrow keys): the dive, then each table read, the value read highlighted. The dive is paused while the tables are open.</p>',
  },
  h3dT: { fr: 'Vue 3D', en: '3D view' },
  h3dB: {
    fr: '<p>Le bouton <b>2D | 3D</b> bascule vers une vue 3D (récif, épave, tombant). Glisser verticalement change la profondeur, horizontalement (ou <kbd>←</kbd> <kbd>→</kbd>) fait tourner le plongeur ; clic droit ou <kbd>Maj</kbd> + glisser pour pivoter la caméra, double-clic pour la recentrer. La simulation est la même qu’en 2D.</p>',
    en: '<p>The <b>2D | 3D</b> button switches to a 3D view (reef, wreck, wall). Dragging vertically changes the depth, horizontally (or <kbd>←</kbd> <kbd>→</kbd>) turns the diver; right-click or <kbd>Shift</kbd> + drag to rotate the camera, double-click to re-centre it. The simulation is the same as in 2D.</p>',
  },
  hPhoneT: { fr: 'Téléphone et hors ligne', en: 'Phone and offline' },
  hPhoneB: {
    fr: '<p>Sur téléphone, les boutons de l’en-tête sont dans le menu <b>⋯</b> ; les boutons de profondeur et la vitesse du temps sont sous la vue mer ; le panneau des onglets s’agrandit avec ⤢ ou en glissant son titre. Le simulateur s’installe comme une application (bouton « Installer l’application » de la fenêtre d’accueil) et fonctionne ensuite sans connexion.</p>',
    en: '<p>On a phone, the header buttons are in the <b>⋯</b> menu; the depth buttons and the time speed are under the sea view; the tabs panel grows with ⤢ or by dragging its title. The simulator installs as an app (“Install the app” button of the welcome window) and then works without a connection.</p>',
  },
  hContactT: { fr: 'Une question, une suggestion ?', en: 'A question, a suggestion?' },
  helpFree: {
    fr: 'Cet outil est gratuit. Remarques et suggestions bienvenues par e-mail :',
    en: 'This tool is free. Comments and suggestions are welcome by e-mail:',
  },
} as const;

export type I18nKey = keyof typeof dict;

let current: Lang = (() => {
  try {
    const saved = localStorage.getItem('divesim.lang');
    if (saved === 'fr' || saved === 'en') return saved;
  } catch {
    /* storage unavailable */
  }
  // Otherwise the browser's (i.e. usually the system's) preferred languages, in order: the first one
  // that is French or English wins; English if neither is listed.
  const prefs = navigator.languages?.length ? navigator.languages : [navigator.language];
  for (const l of prefs) {
    const code = (l ?? '').toLowerCase();
    if (code.startsWith('fr')) return 'fr';
    if (code.startsWith('en')) return 'en';
  }
  return 'en';
})();

export function lang(): Lang {
  return current;
}

export function setLang(l: Lang): void {
  current = l;
  try {
    localStorage.setItem('divesim.lang', l);
  } catch {
    /* storage unavailable */
  }
}

export function t(key: I18nKey): string {
  return dict[key][current];
}

export function isI18nKey(k: string): k is I18nKey {
  return k in dict;
}
