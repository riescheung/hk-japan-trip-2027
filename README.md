# Hong Kong and Japan trip guide

This is a standalone snapshot of the itinerary and its lessons. It does not
sync to TREK. Official photos stay on their source sites; the Alpine lesson
includes freely licensed photos with dates, credits and licence links.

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

## Preview

Run `python3 -m http.server 8796 --bind 127.0.0.1 --directory site` and open
`http://127.0.0.1:8796/`.
