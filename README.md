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

The itinerary follows **Kanazawa, Toyama, the Snow Wall, Nagano and Tokyo**
after Kumano, then returns to Hong Kong for the May 23 stopover.
The **Kanazawa & Alpine Route** map has separate views for the
May 16 rail transfer (`?map=kanazawaTransfer`), May 17 sightseeing and
train to Toyama (`?map=kanazawaSights` and `?map=toyamaTransfer`), May 18
crossing and bus to Nagano (`?map=alpine` and `?map=alpineOnward`), and
May 19 train to Tokyo (`?map=naganoTokyo`). Select a ride to zoom to its
stops. Reference rail times are not confirmed May 2027 departures.

The [Alpine photo guide](https://riescheung.github.io/hk-japan-trip-2027/?day=may18#alps-photos)
appears only when May 18 is selected. It shows the sights in crossing order
and includes links to May footage.

## Day by day

Pick a date to see its map and a Date / Time / Meals & Activities table.
Long travel days have map views for separate legs. Select a map pin or open
an activity row for its photo, practical details and mapped stop when
available. The copy controls still export the compact table and links for
Google Docs. Select a date and share the address to link directly to it,
for example `?day=may17#day-plan`.

## Preview

Run `python3 -m http.server 8796 --bind 127.0.0.1 --directory site` and open
`http://127.0.0.1:8796/`.
