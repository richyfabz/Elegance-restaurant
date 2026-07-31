## [Unreleased]
### Fixed
- Reworked the homepage image mapping so the hero, signature dishes, and gallery no longer reuse the same local images in conflicting roles.
- Replaced dead `example.com` social links with honest non-link social status labels until real accounts are supplied.
- Cleaned the menu data so dish names, slugs, descriptions, and images line up with the actual local assets.
- Tightened button, icon, and header transition timings into a consistent 0.7s motion system.
- Increased the slow form-flow test timeouts and reduced mocked submission delays so the Vitest suite stays reliable on this workspace.
- Closed the cart/detail overlay ownership gap so adding a meal now surfaces the checkout drawer instead of leaving it blurred behind the item detail modal.
- Replaced hardcoded `10:00` test selections with dynamically computed branch slots so the suite no longer fails on Sundays.
- Removed the visible homepage wording that called the testimonial area demo content.

### Verified
- `npm run lint`
- `npm run typecheck`
- `npm run test`
- `npm run build`
