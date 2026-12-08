# Quenchh Co. website

Website for **Quenchh Co.**, an electrolyte ice pop brand (Lemon, Orange, Mango, Litchi, Kala Khatta, Blue Lagoon) from Bannerghatta Road, Bengaluru. Built by Disha Jain (Roll no. IIMBDBE2610447) as the Web Development final project, with the owner's permission.

Live site: https://dishanahata1709-prog.github.io/quenchhco/

## Pages

| Page | File | What it does |
|---|---|---|
| Home | `index.html` | Hero with product photos, nutrition facts, flavour tiles, testimonials, where to find us, bulk-order call to action |
| About | `about.html` | Brand story, key facts, who it's for, where we sell |
| Flavours | `flavours.html` | All six flavours with product photos and prices, nutrition panel, FAQ accordion |
| Gallery | `gallery.html` | Customer taste-test videos, team photo, the full range |
| Order | `order.html` | Order builder that sends the order to WhatsApp, contact details, map, bulk/event enquiry form |
| Thanks | `thanks.html` | Confirmation page after the enquiry form is sent |

## Features

- Order builder with + / − steppers, live total and validation. Sends a pre-filled WhatsApp message to the owner.
- "Add to order" buttons on the flavours page preselect that flavour on the order page (`order.html?flavour=mango`).
- Bulk and event enquiry form that emails the owner through [FormSubmit](https://formsubmit.co) (no backend needed).
- FAQ built with native `<details>` elements.
- Floating WhatsApp chat button on every page except the order page.
- Gallery of taste-test videos (compressed H.264, ~300 KB each) with poster images.
- Responsive, mobile-first layout with a collapsible mobile menu.
- Accessibility: skip link, visible keyboard focus, labelled form fields, reduced-motion support.

## Tech

- HTML5, CSS3 (custom properties, grid, flexbox) and vanilla JavaScript. No frameworks or build step.
- Fonts are self-hosted: Bagel Fat One (headings) and Onest (body), both under the SIL Open Font License.
- Hosted on GitHub Pages.

## Structure

```
index.html  about.html  flavours.html  gallery.html  order.html  thanks.html
css/styles.css
js/main.js
assets/   logo, product photos, team photo, videos, favicon
fonts/    self-hosted woff2 files
```

## Wireframes

Low-fidelity wireframes for each page are in [`docs/wireframes`](docs/wireframes).

## Run locally

Open `index.html` in a browser, or serve the folder:

```
python3 -m http.server 8000
```

## Note

The enquiry form uses FormSubmit. The first time the form is submitted from the live site, FormSubmit sends an activation email to the owner's inbox. The owner clicks it once, and every enquiry after that arrives by email.
