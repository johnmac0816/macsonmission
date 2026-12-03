# Macs on Mission

The refreshed website for John & Rina Macadangdang, missionaries with Within Reach Global in Chiang Mai, Thailand.

It is a plain static site: `index.html`, `styles.css` and `main.js`. It needs no build step and no WordPress.

## Images to add

Put these files in `assets/img/`. You can download the originals from the current WordPress site:

| File | Where it's used | Original |
|---|---|---|
| `family.jpg` | Our story section (portrait, about 4:5) | the family photo on the current homepage |
| `share.jpg` | Link preview on Facebook and Messenger (1200×630) | `/wp-content/uploads/2022/01/facebook-cover.jpg` |

Until `family.jpg` is added, the page shows an indigo placeholder.

## Still to wire up

- **Newsletter form:** connect it to Campaign Monitor (the current provider) or Mailchimp. Right now it does nothing when submitted.
- **Book a call:** replace the link in the "Want to hear the story first?" section with your Calendly or Zoom scheduling link.
- **PayPal:** add your PayPal.me or donate-button link in the Give section.
- **Updates:** the three update links point to the current WordPress news page. Move the posts over, or link them to Substack or Facebook.
- **Testimonials:** the old Give page had testimonials from people you mentored. You can add them back if you want them.

## Publishing

You can use GitHub Pages (Settings → Pages → deploy from `main`), Netlify or Cloudflare Pages. All three are free. Point `macsonmission.com` at the new host only after you've checked the new site.
