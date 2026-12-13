# Miauabit / Meowabit

A static, bilingual travelogue for Jacques and Xena. The illustrated map and photo gallery run in the browser. Both editions are generated from the same story and photo catalog.

## Build and preview

Run `node scripts/build.mjs` from the repository root. Any current Node.js LTS release can build the site without installing dependencies.

To preview both editions and test switching between them, run `python3 -m http.server 4173 --bind 127.0.0.1 --directory dist` and open [German](http://127.0.0.1:4173/preview/de/) or [English](http://127.0.0.1:4173/preview/en/). The preview editions link to each other locally.

## Deploy the Cloudflare Pages preview

The GitHub **Website** workflow builds both editions for pull requests and pushes to `main`. Its deploy job publishes a single bilingual build to the existing `miauabit-preview` Cloudflare Pages project. The preview starts in German and links to the English edition on the same host. It is public to anyone with the URL and sends a `noindex` header. The deployed preview has its own Cloudflare hosting privacy notices.

1. In Cloudflare, create a custom API token with **Account → Cloudflare Pages → Edit**, scoped to the account that owns `miauabit-preview`. Copy the account ID and token. [Cloudflare Pages CI setup](https://developers.cloudflare.com/pages/how-to/use-direct-upload-with-continuous-integration/)
2. In GitHub, open **Settings → Environments** and create `cloudflare-preview`. Limit deployments to the `main` branch. Add the account ID as the environment variable `CLOUDFLARE_ACCOUNT_ID` and the token as the environment secret `CLOUDFLARE_API_TOKEN`. [GitHub deployment environments](https://docs.github.com/en/actions/how-tos/deploy/configure-and-manage-deployments/manage-environments)
3. Once the workflow is on `main`, open **Actions → Website → Run workflow**, select `main`, and run it. The job deploys both languages and checks the published homepages and indexing headers at [German](https://miauabit-preview.pages.dev/de/) and [English](https://miauabit-preview.pages.dev/en/).

Set the repository Actions variable `CLOUDFLARE_AUTO_DEPLOY` to `true` to also publish after successful builds on pushes to `main`. Pull requests only build and validate the site.

To generate the exact upload directory locally, run `node scripts/build.mjs --cloudflare-preview`. It writes `dist/cloudflare-preview/`.

## Deploy the custom domains

On `main`, open **Actions → Website → Run workflow** and select **production** as the target. The job publishes each language to its own Cloudflare Pages project and reports the verified Pages URLs. It uses the same Cloudflare account credentials as the preview. It creates the production projects on the first run.

| Custom domain | Edition | Cloudflare Pages project |
| --- | --- | --- |
| `www.miauabit.de` | German | `miauabit-de` |
| `meowabit.de` | English | `meowabit-de` |

For `meowabit.de`, use the Cloudflare DNS zone and the assigned Cloudflare nameservers at STRATO. Add the bare domain under **Workers & Pages → meowabit-de → Custom domains** after the zone activates. For `www.miauabit.de`, keep the nameservers at STRATO and add the subdomain under **Workers & Pages → miauabit-de → Custom domains**. Its CNAME in STRATO points to `miauabit-de.pages.dev`. Verify HTTPS in both projects. [Cloudflare Pages custom domains](https://developers.cloudflare.com/pages/configuration/custom-domains/) · [STRATO DNS settings](https://www.strato.de/faq/domains/wie-kann-ich-bei-strato-meine-dns-eintraege-verwalten/)

The production build includes Cloudflare hosting privacy notices and links to the counterpart custom domain. The `preview` target remains the default.

## Update the journey

Edit the German and English stories in [scripts/content.mjs](scripts/content.mjs). The opening stamp and the Moabit postcard both carry the planned move date. Update both when the move happens and deploy both editions using the **Website** workflow.

The photo catalog is [scripts/photos.mjs](scripts/photos.mjs). Media in `public/assets/photos/` comes from the selected Miauabit album. Stills are resized WebP files, and the Vermont clip is an animated GIF. The exports omit source metadata. The gallery groups media by stop on the map. Postcard assignments are listed separately in the catalog.
