
Luxury Lighting - Package
-------------------------
Contains:
  - static-site/           -> fully split static site (HTML / css / js / assets)
  - wordpress-theme/       -> basic WordPress starter theme (drop into wp-content/themes/)
  - netlify.toml           -> simple Netlify publish config

How to use:
  - Static site: open static-site/index.html in a browser.
  - Netlify: push this repo and connect site to Netlify; publish dir is 'static-site' (netlify.toml set).
  - WordPress: copy 'wordpress-theme' folder into wp-content/themes/ and activate in WP admin.

Notes:
  - Contact form is demo-only. To wire a backend, use Netlify Forms, Formspree, or your own server endpoint.
  - Images are SVG placeholders; replace assets/images/*.svg with your product photos.
