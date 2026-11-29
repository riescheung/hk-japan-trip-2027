# Hong Kong and Japan trip guide

This is a standalone snapshot of the itinerary and Kumano trail guide. It does
not sync to TREK. Official photos remain on their source sites rather than being
copied into this public snapshot.

## Publish

In the GitHub repository, set **Settings → Pages → Source** to **GitHub Actions**.
Then run **Publish trip guide** from the **Actions** tab on the `main` branch.
Only `site/` is deployed. The deployment job links to the public site.

To update the site, edit the snapshot under `site/`, push the changes, and run
the workflow again.

## Preview

Run `python3 -m http.server 8796 --bind 127.0.0.1 --directory site` and open
`http://127.0.0.1:8796/`.
