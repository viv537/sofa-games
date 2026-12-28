# Sofa games relay

Phones normally talk straight to the TV. Some Wi-Fi networks block devices from reaching each other, and those phones then can't join. This small server passes messages between them instead. The game switches to it by itself.

[![Deploy to Cloudflare](https://deploy.workers.cloudflare.com/button)](https://deploy.workers.cloudflare.com/?url=https://github.com/viv537/sofa-games/tree/main/relay)

1. Press the button and sign in to Cloudflare (the free plan is enough).
2. Press Deploy. Cloudflare shows an address ending in `.workers.dev`.
3. Put that address in `RELAY` at the top of `source/site/net.js`, starting with `wss://` instead of `https://`, and build the site.

It keeps no records. Only pages on `https://viv537.github.io` can use it. To allow another site, change `ALLOW` in `wrangler.jsonc`.
