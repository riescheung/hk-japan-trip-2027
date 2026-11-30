# Hong Kong and Japan trip guide

This is a standalone snapshot of the itinerary and its lessons. It does not
sync to TREK. The day planner and Alpine lesson use freely licensed photos
with credits and licence links. The day planner labels reference images
that show a dish or area rather than the exact venue. Its new photos are
resized to WebP for the web.

## Publish

In the GitHub repository, set **Settings → Pages → Source** to **GitHub Actions**.
Then run **Publish trip guide** from the **Actions** tab on the `main` branch.
Only `site/` is deployed. The deployment job links to the public site.

To update the site, edit the snapshot under `site/`, push the changes, and run
the workflow again.

## Travel maps

Choose **Keep the Alps**, **Skip the Alps** (Tokyo first), **Kanazawa instead**
or **Kamikochi instead** at the top of the guide. The choice changes the May
16–17 maps, overnights, itinerary and exports without moving the Kumano stays
or May 18 sumo. Share a choice with `?route=alps`, `?route=skip-alps`,
`?route=kanazawa` or `?route=kamikochi`. The original Alps route also lists
an optional Kanazawa dinner stop before the Toyama overnight.

The **Toyama & Alpine Route** map has separate views for the May 16 rail
transfer (`?map=toyamaTransfer`), the May 17 Alpine crossing (`?map=alpine`)
and the onward connections to Tokyo (`?map=alpineOnward`). Select a ride
in the sequence to zoom to its stops. The rail times illustrate a reference
timetable; they are not confirmed May 2027 departures.

The [Alpine photo lesson](https://riescheung.github.io/hk-japan-trip-2027/#alps-photos)
shows the sights in crossing order, with May footage and off-route detours
separated from the same-day plan.

## Day by day

Pick a date to see its map and a Date / Time / Meals & Activities table.
Long travel days have map views for separate legs. Select a map pin or open
an activity row for its photo, practical details and mapped stop when
available. The copy controls still export the compact table and links for
Google Docs. Select a date and share the address to link directly to it,
for example `?route=kamikochi&day=may17#day-plan`.

## Preview

Run `python3 -m http.server 8796 --bind 127.0.0.1 --directory site` and open
`http://127.0.0.1:8796/`.
