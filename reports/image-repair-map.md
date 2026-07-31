# Image Repair Map

| Area | Previous issue | New mapping | Result |
|---|---|---|---|
| Header brand mark | Broken preview rendering on the logo asset | `src/config/restaurant.ts` now points at `/img/embers%20logo.jpg` | Header logo renders in preview and build |
| Hero | Approved food image not delivered in production preview | Root `img` assets mirrored into `public/img` | Hero image now renders correctly |
| Story section | Duplicated hero image on the same page | Switched to the family-style spread asset | Home page no longer repeats the hero image |
| Gallery | Mixed in menu/testimonial images and created same-page duplication | Rebuilt gallery from four non-menu portrait assets | Gallery now has distinct media on the home page |
| Menu item alt text | Product imagery had empty alt text in interactive cards and overlays | Added item-name alt text in card, modal, and cart | Screen-reader names are meaningful |

