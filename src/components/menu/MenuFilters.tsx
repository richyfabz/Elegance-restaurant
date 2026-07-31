import { Search } from 'lucide-react';
import type { ReactNode } from 'react';
import { menuCategories } from '@/data/menu';

type MenuFiltersProps = {
  search: string;
  category: string;
  spice: string;
  dietary: string;
  onSearch: (value: string) => void;
  onCategory: (value: string) => void;
  onSpice: (value: string) => void;
  onDietary: (value: string) => void;
  extra?: ReactNode;
};

export function MenuFilters({ search, category, spice, dietary, onSearch, onCategory, onSpice, onDietary, extra }: MenuFiltersProps) {
  return (
    <div className="menu-filters card">
      <label className="search-field">
        <Search size={16} />
        <span className="visually-hidden">Search dishes</span>
        <input value={search} onChange={(event) => onSearch(event.target.value)} placeholder="Search dishes" />
      </label>
      <div className="menu-filters__selects">
        <label>
          <span className="visually-hidden">Category</span>
          <select value={category} onChange={(event) => onCategory(event.target.value)}>
            {menuCategories.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>
        </label>
        <label>
          <span className="visually-hidden">Spice</span>
          <select value={spice} onChange={(event) => onSpice(event.target.value)}>
            <option value="">All spice levels</option>
            <option value="0">Mild</option>
            <option value="1">Light</option>
            <option value="2">Medium</option>
            <option value="3">Hot</option>
          </select>
        </label>
        <label>
          <span className="visually-hidden">Dietary</span>
          <select value={dietary} onChange={(event) => onDietary(event.target.value)}>
            <option value="">All diets</option>
            <option value="halal-friendly">Halal friendly</option>
            <option value="vegetarian">Vegetarian</option>
            <option value="fish">Fish</option>
          </select>
        </label>
      </div>
      {extra ? <div>{extra}</div> : null}
    </div>
  );
}
