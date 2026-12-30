import { useCallback, useState } from 'react';
import SectionHeading from '../components/SectionHeading';
import CertificateCard from '../components/CertificateCard';
import CertificatePanel from '../components/CertificatePanel';
import useDragScroll from '../hooks/useDragScroll';
import { CERTIFICATES } from '../data/certificates';

export default function Certificates() {
  const listRef = useDragScroll();
  // The last certificate stays rendered while the panel slides out
  const [selected, setSelected] = useState(null);
  const [open, setOpen] = useState(false);

  const show = (certificate) => {
    setSelected(certificate);
    setOpen(true);
  };
  const close = useCallback(() => setOpen(false), []);

  return (
    <section id="certificates" className="section" aria-labelledby="certificates-heading">
      <div className="container">
        <SectionHeading
          id="certificates-heading"
          eyebrow="Certificates"
          title="Certificates & Credentials"
        />

        <ul className="cert-list" ref={listRef}>
          {CERTIFICATES.map((certificate) => (
            <li key={certificate.id}>
              <CertificateCard certificate={certificate} onOpen={show} />
            </li>
          ))}
        </ul>
      </div>

      <CertificatePanel certificate={selected} open={open} onClose={close} />
    </section>
  );
}
