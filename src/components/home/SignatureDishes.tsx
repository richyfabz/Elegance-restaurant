import { SectionHeading } from '@/components/common/SectionHeading';
import { MenuGrid } from '@/components/menu/MenuGrid';
import { menuItems, featuredMenuIds } from '@/data/menu';
import type { MenuItem } from '@/types/menu';

export function SignatureDishes() {
  const items = featuredMenuIds
    .map((id) => menuItems.find((item) => item.id === id))
    .filter((item): item is MenuItem => Boolean(item));

  return (
    <section className="section">
      <div className="container stack">
        <SectionHeading
          eyebrow="Signature dishes"
          title="The dishes guests return for."
          description="A concise edit of the menu, chosen to show the range of our kitchens from jollof and swallows to grills and sharing trays."
        />
        <MenuGrid items={items} />
      </div>
    </section>
  );
}
