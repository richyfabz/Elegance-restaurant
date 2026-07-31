import { ArrowUpRight, MapPinned } from 'lucide-react';
import { motion } from 'framer-motion';
import { motionTokens } from '@/config/restaurant';
import { buildGoogleMapsEmbedUrl } from '@/utils/maps';
import type { Branch } from '@/config/restaurant';

type BranchMapCardProps = {
  branch: Branch;
};

export function BranchMapCard({ branch }: BranchMapCardProps) {
  const mapUrl = buildGoogleMapsEmbedUrl(branch.address);

  return (
    <motion.article
      className="branch-map card"
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: motionTokens.durationBase }}
    >
      <div className="branch-map__top">
        <div className="cluster">
          <MapPinned size={18} />
          <strong>{branch.name}</strong>
        </div>
        <a className="button button-secondary branch-map__link" href={branch.directionsUrl} target="_blank" rel="noreferrer">
          Get directions <ArrowUpRight size={16} />
        </a>
      </div>
      <div className="branch-map__frame">
        <iframe
          title={`Google Map for ${branch.name}`}
          src={mapUrl}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        />
      </div>
      <p className="muted">{branch.address}</p>
    </motion.article>
  );
}
