# Embed in the knowledge website

This fork preserves the original scene, interactions, artwork, author notices and license. `src/host-bridge.js` adds an Escape close message only when embedded in a same-origin parent.

The knowledge website builds the scene under `/experiences/snow-globe/` and opens it in a dialog from a homepage entry. The host handles authenticated user selection and the once-per-login welcome marker; account names and session details stay in the host project.

The parent verifies both `event.origin === location.origin` and `event.source === iframe.contentWindow` before handling `{type: 'snow-globe:close'}`. Closing removes the iframe and stops rendering. The standalone snow-globe controls continue to work.

The host bundles Three.js locally, keeps LICENSE and three-LICENSE.txt in the deployment, and requires an authenticated session for the scene and assets. Reuse permissions from the original author remain applicable to this fork.
