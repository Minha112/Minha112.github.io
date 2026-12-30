import { useEffect, useRef } from 'react';
import { Check, ExternalLink, Maximize2, X } from 'lucide-react';

/**
 * Details panel that slides in from the right. A native modal <dialog> handles
 * the Escape key, keeps focus inside, and returns focus to the card on close.
 */
export default function CertificatePanel({ certificate, open, onClose }) {
  const dialogRef = useRef(null);
  const bodyRef = useRef(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (open && !dialog.open) {
      const root = document.documentElement;
      root.style.setProperty('--scrollbar-width', `${window.innerWidth - root.clientWidth}px`);
      dialog.showModal();
      bodyRef.current?.scrollTo(0, 0);
    } else if (!open && dialog.open) {
      dialog.close();
    }
  }, [open]);

  return (
    <dialog
      ref={dialogRef}
      className="cert-panel"
      aria-labelledby="cert-panel-title"
      // This event arrives late: ignore it if another certificate is already open
      onClose={() => !dialogRef.current?.open && onClose()}
      onClick={(event) => event.target === event.currentTarget && onClose()}
    >
      {certificate && (
        <div className="cert-panel-body" ref={bodyRef}>
          <button
            type="button"
            className="cert-panel-close"
            aria-label="Close certificate"
            onClick={onClose}
          >
            <X size={18} aria-hidden="true" />
          </button>

          <h3 id="cert-panel-title">{certificate.title}</h3>

          <img
            key={certificate.id}
            src={certificate.image}
            alt={`Certificate: ${certificate.title}, ${certificate.issuer}`}
            width={certificate.width}
            height={certificate.height}
          />

          <p className="cert-panel-meta">
            {certificate.issuer}
            {certificate.verifyUrl && (
              <span className="cert-verified" role="img" aria-label="Verifiable online">
                <Check size={12} strokeWidth={3} aria-hidden="true" />
              </span>
            )}
            {certificate.date && <span>· {certificate.date}</span>}
          </p>

          <ul className="cert-panel-skills" aria-label="Topics">
            {certificate.skills.map((skill) => (
              <li key={skill} className="chip">
                {skill}
              </li>
            ))}
          </ul>

          <p className="cert-panel-details">{certificate.details}</p>

          <div className="cert-panel-actions">
            <a
              href={certificate.image}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-secondary btn-sm"
            >
              <Maximize2 size={15} aria-hidden="true" />
              <span>Full size</span>
            </a>
            {certificate.verifyUrl && (
              <a
                href={certificate.verifyUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-primary btn-sm"
              >
                <ExternalLink size={15} aria-hidden="true" />
                <span>View on {certificate.platform ?? certificate.issuer}</span>
              </a>
            )}
          </div>
        </div>
      )}
    </dialog>
  );
}
