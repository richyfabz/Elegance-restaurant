import { Link } from 'react-router-dom';
import { restaurantConfig } from '@/config/restaurant';

type BrandMarkProps = {
  compact?: boolean;
};

export function BrandMark({ compact = false }: BrandMarkProps) {
  return (
    <Link className="brand-mark" to="/" aria-label={restaurantConfig.name}>
      <img
        className={compact ? 'brand-mark__logo brand-mark__logo--compact' : 'brand-mark__logo'}
        src={restaurantConfig.logoImage}
        alt=""
        aria-hidden="true"
      />
      <span className="brand-mark__text">
        <span className="brand-mark__name">Elegance</span>
        <span className="brand-mark__tag">{compact ? 'Nigerian dining' : 'Nigerian restaurant'}</span>
      </span>
    </Link>
  );
}
