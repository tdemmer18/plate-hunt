# Plate Hunt

A road trip license plate game for iPad (works on phones too). Spot a plate, tap it, and it gets a green checkmark while the count at the top goes up. Use **Count: Trip / All-time** to switch between this trip and a running list of every plate you have ever found across all logged trips (past-trip finds show a softer checkmark; tapping one captures it for this trip too). Use **Show: All / Left** to see every plate or just the ones still out there; the ⓘ button on a plate opens its details. Switch to **Map** to see which parts of the country you've covered. In **Settings**, **Plate style: Real** swaps the game plates for each state's current standard plate (2026 designs) with its real colors, slogan and serial style. Tap **+** at the top to start a named trip. It runs until you tap **Complete trip** at the bottom of the home screen, and a trip summary pops up showing every plate you found (first-ever finds are tagged NEW). The trip is then saved with its dates in the **Trips** standings in **Settings** (the gear), ranked by plates found; tap **Show plates** on any trip to see the plates it found. Capturing a plate with no trip running starts one automatically.

**Play:** https://tdemmer18.github.io/plate-hunt/

## Install on iPad (works offline)

1. Open the link above in **Safari** while you have internet.
2. Tap the **Share** button, then **Add to Home Screen**.
3. Open Plate Hunt from the home screen icon once so it saves itself.

After that it runs full screen with no internet at all. Progress is saved on the iPad.

## How it's built

Plain HTML, CSS and JavaScript with no build step. State and province facts and team lists live in `info.js`, extra learning content in `learn.js`, and real-plate designs in `realplates.js`, and outline drawings (from Natural Earth and the U.S. Census, both public domain) in `shapes.js`. `sw.js` is a service worker that caches every file for offline play. The fonts are stored in the repo, so nothing loads from the internet.

To publish changes, edit the files, bump `VERSION` in `sw.js`, and push to `main`.
