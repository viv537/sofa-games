# Sofa games relay

Phones normally talk straight to the TV. Some Wi-Fi networks block devices from reaching each other, and those phones then can't join. This small server passes messages between them instead. The game switches to it by itself.

It runs on Cloudflare as part of the `sofa-games` Worker, set up in `wrangler.jsonc` at the top of this project. Pushing to main updates it.

It keeps no records. Only the pages listed under `ALLOW` in `wrangler.jsonc` can use it. The game finds it through `RELAY` at the top of `source/site/net.js`.
