import { useEffect, useMemo, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { MenuFilters } from '@/components/menu/MenuFilters';
import { MenuGrid } from '@/components/menu/MenuGrid';
import { SectionHeading } from '@/components/common/SectionHeading';
import { menuItems } from '@/data/menu';
import { useDocumentMeta } from '@/hooks/useDocumentMeta';
import { restaurantConfig } from '@/config/restaurant';
import { getMenuItemBySlug } from '@/utils/product';
import { useUiState } from '@/state/ui';

export function MenuPage() {
  const location = useLocation();
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('All');
  const [spice, setSpice] = useState('');
  const [dietary, setDietary] = useState('');
  const openItemDetail = useUiState((state) => state.openItemDetail);
  const closeItemDetail = useUiState((state) => state.closeItemDetail);
  useDocumentMeta(`Menu | ${restaurantConfig.name}`, 'Browse Nigerian dishes, featured meals, and prices in naira.');

  useEffect(() => {
    const itemSlug = new URLSearchParams(location.search).get('item');
    if (!itemSlug) {
      closeItemDetail();
      return;
    }

    const item = getMenuItemBySlug(itemSlug);
    if (item) {
      openItemDetail(item);
    }

    return () => {
      closeItemDetail();
    };
  }, [closeItemDetail, location.search, openItemDetail]);

  const items = useMemo(
    () =>
      menuItems.filter((item) => {
        const matchesSearch =
          item.name.toLowerCase().includes(search.toLowerCase()) || item.description.toLowerCase().includes(search.toLowerCase());
        const matchesCategory = category === 'All' || item.category === category;
        const matchesSpice = !spice || String(item.spiceLevel ?? '') === spice;
        const matchesDietary = !dietary || item.dietary?.includes(dietary);
        return matchesSearch && matchesCategory && matchesSpice && matchesDietary;
      }),
    [category, dietary, search, spice],
  );

  return (
    <section className="section">
      <div className="container stack">
        <SectionHeading
          eyebrow="Menu"
          title="Discover the full menu."
          description="Search by dish, narrow by category, or filter by spice and dietary tags."
        />
        <MenuFilters
          search={search}
          category={category}
          spice={spice}
          dietary={dietary}
          onSearch={setSearch}
          onCategory={setCategory}
          onSpice={setSpice}
          onDietary={setDietary}
        />
        {items.length > 0 ? (
          <MenuGrid items={items} />
        ) : (
          <div className="empty-state card">
            <h2>No dishes match these filters.</h2>
            <p className="muted">Try removing a filter or adjusting your search term.</p>
          </div>
        )}
      </div>
    </section>
  );
}
