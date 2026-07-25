import { Star } from 'lucide-react';

type StarRatingProps = {
  value: number;
  label: string;
};

export function StarRating({ value, label }: StarRatingProps) {
  return (
    <div className="cluster" aria-label={label}>
      {Array.from({ length: 5 }).map((_, index) => (
        <Star
          key={index}
          size={16}
          fill={index < value ? 'currentColor' : 'none'}
          strokeWidth={index < value ? 0 : 1.5}
          aria-hidden="true"
        />
      ))}
      <span className="visually-hidden">{label}</span>
    </div>
  );
}
