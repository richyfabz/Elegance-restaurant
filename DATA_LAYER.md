# Elegance Data Layer

## Choice
- The current repository is a front-end Vite application, so the smallest practical persistence layer is a browser-side product store backed by `localStorage`.
- Product catalogue records live in `src/services/productStore.ts`.
- UI-facing menu items are mapped from the stored records through `src/utils/product.ts` and `src/data/menu.ts`.

## Product schema
Each product record supports:
- `id`
- `name`
- `slug`
- `description`
- `category`
- `price`
- `images`
- `availability`
- `options`
- `featured`
- `spiceLevel`
- `tags`
- `dietary`
- `sectionNote`
- `created_at`
- `updated_at`

## Frontend communication
- Menu pages, detail modals, and product sharing all read from the same mapped catalogue.
- The share URL uses `/menu?item=<slug>` so the product can be reopened consistently.
- Reservation and order forms still use mocked services, with submission messaging kept honest.

## Environment variables
- No secret database credentials are required in the current build.
- `.env.example` exists for future backend wiring and central contact placeholders.

## Notes
- If a real backend is introduced later, the product store can be swapped for an API client without changing the visible UI contracts.
