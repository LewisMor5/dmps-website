# Debbie Morrow People Solutions: new website

Plain HTML/CSS/JS. There is no build step, so you can upload the folder as it is.

## Files
- `index.html`: home
- `about.html`, `services.html`, `blog.html`, `contact.html`
- `post.html`: shows one blog post (`post.html?p=slug`)
- `404.html`: "page not found" page
- `css/styles.css`: all styling (brand colours are at the top)
- `js/posts.js`: **all blog posts live here**. To add a new post, copy a block and paste it at the top.
- `js/main.js`: menu, blog and contact form code

## Before you go live
1. **Contact form:** create a free form at https://formspree.io using debbie@dmps.uk, then put the form ID in
   `FORMSPREE_ID` at the top of `js/main.js`. Until you do this, the form opens the visitor's email app instead.
2. **Images:** the logo and Debbie's photos are in `images/`. The blog post pictures still load from the old
   GoDaddy image server (`img1.wsimg.com`) and will stop working if the GoDaddy Website Builder plan is cancelled.
   To fix that, save them into `images/blog/` and update the `image:` lines in `js/posts.js`.

## Hosting
GoDaddy **Website Builder** doesn't accept uploaded code. Use one of these instead:
- **Netlify** (free): drag this folder onto https://app.netlify.com/drop, then add the domain dmps.uk in Domain settings
  and update the DNS records at GoDaddy as Netlify tells you.
- **GoDaddy Web Hosting (cPanel)**: upload the contents of this folder into `public_html`.
- **GitHub Pages** (free): push the folder to a repo and turn on Pages.

Keep the old site live until the new one is working on the domain.
