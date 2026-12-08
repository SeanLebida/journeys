# Changelog

All notable changes to Journeys are documented in this file.

## [0.3.32] - 2026-12-08

### Store notes

Hezekiah's story now walks from Lachish to Jerusalem. New finds include the priestly blessing on silver, Balaam's name, Belshazzar, a Jewish temple in Egypt, the Great Isaiah Scroll, Shishak's campaign, Ekron, ivory from Samaria, the temple warning, and a Jerusalem synagogue inscription. An Egyptian mining temple in Sinai is on the map.

### Details

- Hezekiah journey from Lachish to Jerusalem (`journey-hezekiah`).
- Finds: Ketef Hinnom (priestly blessing), Deir Alla (Balaam), Belshazzar cylinder, Elephantine Jewish temple, Great Isaiah Scroll, Serabit el-Khadim (Egyptian mining temple in Sinai, not an Israelite camp).
- Confirmed finds: Shoshenq/Shishak Karnak list (no readable Jerusalem mention), Ekron inscription (city name, not the ark story), Samaria ivories (medium confidence), temple warning inscription (barrier text, not the arrest narrative), Theodotos synagogue (not the Freedmen synagogue).
- Soleb omitted (south of map bounds).

## [0.3.31] - 2026-12-08

### Store notes

The Exodus now stops at the sea crossing. The line crosses the northern Gulf of Suez, and the other proposed crossings stay on the map with their width, depth, and slope. Rephidim, where Moses struck the rock, is its own stop. Reports of chariot parts and remains are marked unconfirmed.

### Details

- Exodus journey ends on Yam Suph with a working Red Sea trace across the northern Gulf of Suez; alternate crossing pins keep ETOPO 2022 width, depth, and slope on site cards.
- Rephidim stop, route extras, chariot and Nuweiba artifact claims labeled unconfirmed; `scripts/compute-red-sea-transects.mjs` and research notes under `docs/research/`.

## [0.3.30] - 2026-11-13

### Store notes

A Bible chapter that isn't on this device now waits and opens on its own instead of showing an error.

### Details

The proxy keeps a YouVersion response for the lifetime its Cache-Control allows, and a chapter that is not on the device waits instead of showing a status code.

## [0.3.29] - 2026-11-13

Trace this journey now opens the journey you tapped. Journey links are easier to tap, and the Bible version picker fits every language and smaller screens.

## [0.3.28] - 2026-11-13

Bible picker fixes. Built-in Bibles fold away so more versions fit on screen, searching a language name like Spanish now works, and switching languages clears the old list right away.

## [0.3.27] - 2026-11-13

Choosing a Bible is easier. Search by name or language, see your recent versions first, and tap any version to read or download it. More YouVersion Bibles now appear in the list and will open as they become available.

## [0.3.26] - 2026-11-12

• Bible downloads now keep going while you read, and on Android even after you leave the app, with a notification when the translation is ready.
• An interrupted download picks up where it stopped instead of starting over.
• The What's new screen now shows what changed in each update instead of repeating older notes.

## [0.3.25] - 2026-11-11

• Bible downloads now keep going while you read, and on Android even after you leave the app, with a notification when the translation is ready.
• An interrupted download picks up where it stopped instead of starting over.
• When a download can't connect, the message now says so in plain words.

## [0.3.24] - 2026-11-11

• Six complete Bibles now ship in the app: KJV, ASV, Berean Standard, World English, Young's Literal and the 1599 Geneva.
• Download more translations from the new Translations tab, including NASB 1995 and 2020, and read them offline.
• Paul's journeys and the apostles' stories are rewritten in plain sentences, and nine stops that were cut off are finished.
• The About page now opens with why Journeys exists.

## [0.3.23] - 2026-11-07

• Journey progress stays centered in the part of the map you can see, and arrival details no longer cover most of the view.
• Map zoom buttons sit below the status bar.

## [0.3.22] - 2026-11-07

• Each of the Twelve has his own journey. Peter keeps his. The shared line is only the places they were together.
• A stop without a free photo shows a close satellite view online, and the bundled relief with no signal.
• The map now reaches Hecatompylos in Parthia.

## [0.3.21] - 2026-11-07

• The journey path, stop dots, and current location stay on the map with no signal.
• Shaded relief ships in the install. Satellite, streets, and the Roman map stay online.
• Zoom controls sit below the header on a wide screen.
• A close zoom eases back out at the start of a leg, and a long leg takes longer to cross.

## [0.3.20] - 2026-11-05

• Journeys, map routes, the timeline, and quizzes reopen where you left off.
• Opening a passage in the reader highlights that passage and starts at its first verse. The note stays closed until you tap a verse number.

## [0.3.19] - 2026-11-02

• The map layers pill now sits at the top of every map, and the Atlas filters live inside it.

## [0.3.18] - 2026-11-02

• Timeline era chips scroll to that era instead of opening a missing page on the phone apps.
• The phone apps remind you when a store update is ready and show what's new after you update.

## [0.3.17] - 2026-11-02

• Tapping a place on the Atlas shows its details first, and Close returns you to where you were scrolled.
• The iOS app uses the Journeys compass icon and is prepared for the App Store.

## [0.3.16] - 2026-10-03

• Larger tap targets (44px) across the shell, dock, and toolbar.
• Mobile shell uses full viewport height (100dvh).
• Dock and toolbar accessibility improvements.

## [0.3.15] - 2026-10-01

• Close place details when you move the map or tap elsewhere.
• Map place-detail sits below sheets and chrome (no overlay covering UI).

## [0.3.14] - 2026-10-01

• Tap a rival identification to find that location on the map.
• Place sheets keep the site centered in the visible map area (sheet / rail / sidebar offset), not under the description.
• Quiz “place a pin” peeks the sheet so the map is tappable.
• External map links open on Android via the system browser.
• PWA install metas and a web/Android/iOS platform checklist.
• iOS App Store path: deployment target iOS 15, privacy manifest, Release signing, TestFlight workflow. The signed IPA exports. Upload waits on an App Store Connect app record, which this API key cannot create. Review media and paste-ready listing are in `docs/store-assets/apple/`.
• The iOS home-screen icon and launch image use the Journeys compass. The Capacitor placeholder is gone.

## [0.3.13] - 2026-09-22

• Timeline lists the birth of Jesus (Bethlehem, Egypt, the return, the temple at age twelve) and the ministry through the Ascension, with patriarchs and Old Testament battles.
• Battles that fall close together no longer cover one another, so each one can be opened.
• Store listing for the next closed test describes that whole record.

## [0.3.12] - 2026-09-07

Initial testing release of Journeys — Atlas of the Apostles:
• Interactive Route Tracing: Animated journeys of Jesus & Paul.
• Sandbox Atlas: Roman roads, province borders & archaeology.
• Biblical Timeline: Chronology from Creation through Rome.
• Offline Bible Reader: KJV & ASV text linked to the map.
• Guided Lessons & Quizzes: Biblical geography and history.
• 100% Offline: No accounts, no ads, zero tracking.
