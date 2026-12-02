import { Liyavel } from './Ornaments.jsx';
import Sinhala from './Sinhala.jsx';
import { EVENT } from '../data/content.js';

export default function Footer() {
  return (
    <footer className="footer">
      <Liyavel className="divider" />
      <div className="footer-inner">
        <Sinhala text={EVENT.nameSi} as="p" className="footer-si" />
        <p className="footer-mail">Faculty office: <a href={`mailto:${EVENT.email}`}>{EVENT.email}</a></p>
        <address className="footer-address">
          {EVENT.address.map((l) => (<span key={l}>{l}</span>))}
        </address>
        <p className="footer-link"><a href={EVENT.facultySite} target="_blank" rel="noreferrer">fct.kln.ac.lk</a></p>
        <p className="footer-copy">© {new Date().getFullYear()} {EVENT.faculty}, {EVENT.university}</p>
      </div>
    </footer>
  );
}
