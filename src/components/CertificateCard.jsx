import { Eye } from 'lucide-react';

export default function CertificateCard({ certificate, onOpen }) {
  const { title, issuer, date, image, width, height } = certificate;

  return (
    <button
      type="button"
      className="cert-card"
      aria-haspopup="dialog"
      onClick={() => onOpen(certificate)}
    >
      <span className="cert-thumb">
        <img
          src={image}
          alt=""
          width={width}
          height={height}
          loading="lazy"
          decoding="async"
          draggable="false"
        />
        <span className="cert-view" aria-hidden="true">
          <Eye size={16} />
          View
        </span>
      </span>
      <span className="cert-title">{title}</span>
      <span className="cert-meta">
        {[issuer, date].filter(Boolean).join(' · ')}
      </span>
    </button>
  );
}
