# psv6

This is the personal site for Paras.

Stands for paras site version 6.
This iteration tears out most of the complexity of prior version of this site.
I choose to do this because it
+ radically simplifies the code
+ allows complete freedom on each page

I have accepted some drawbacks, such as
- inconvenience when authoring posts
- repetition of some code

I want well written HTML/CSS/JS no div hell and well organized and minimal CSS.

python3 -m http.server 8006 -d src

## TODO

- Decide how to handle post URLs. Currently links use `.html` extensions so they
  work under `python3 -m http.server -d src`. GitHub Pages auto-rewrites
  extensionless URLs, so dropping `.html` works in prod but not locally.
  Options: keep `.html`, switch dev server, or restructure each post into its
  own directory with `index.html`.
