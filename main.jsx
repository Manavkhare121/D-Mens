import React, { useState } from 'react';
import { createRoot } from 'react-dom/client';
import './style.css';

const links = [
  ['Google', 'Google Review', import.meta.env.VITE_REVIEW_URL || 'https://search.google.com/local/writereview?placeid=ChIJ9WWn7CZDfDkRm5lWUKtLoYc'],
  ['WhatsApp', 'WhatsApp', import.meta.env.VITE_WHATSAPP_URL || 'https://wa.me/?text=D%20Menswear'],
  ['Instagram', 'Instagram', import.meta.env.VITE_INSTAGRAM_URL || 'https://www.instagram.com/dmens.in?evlk=MWhtbnB5emthcXN6eA==']
];

function prefersReducedMotion() {
  return matchMedia('(prefers-reduced-motion: reduce)').matches;
}

function SeatedGallery() {
  const [pose, setPose] = useState(0);
  React.useEffect(() => {
    if (prefersReducedMotion()) return;
    const timer = setInterval(() => setPose(current => (current + 1) % 9), 2400);
    return () => clearInterval(timer);
  }, []);

  const original = pose % 3 === 0;
  const frame = original ? pose / 3 : pose - Math.floor(pose / 3) - 1;
  return <div className="poses" role="img" aria-label="Model in a black suit posing on a chrome chair">
    <img src="/chair.png" alt="" hidden={!original}
      style={{ transform: 'translateX(-' + frame * 100 / 3 + '%)' }}/>
    <img src="/seated.png" alt="" hidden={original}
      style={{ transform: 'translate(-' + (frame % 3) * 100 / 3 + '%, -' + Math.floor(frame / 3) * 50 + '%)' }}/>
  </div>;
}

function App() {
  const [walking, setWalking] = useState(() => !prefersReducedMotion());
  const intro = React.useRef(null);

  React.useEffect(() => {
    if (!walking) return;
    const finish = () => setWalking(false);
    // The intro is 3.5s long. A stalled video may never fire ended or error.
    const timeout = setTimeout(finish, 5500);
    intro.current.play().catch(finish);
    return () => clearTimeout(timeout);
  }, [walking]);

  return <>
    {walking ? <main className="runway" aria-label="Menswear model walking towards you">
      <video ref={intro} className="walker" src="/stride-fix.mp4"
        autoPlay muted playsInline preload="auto"
        onEnded={() => setWalking(false)} onError={() => setWalking(false)}/>
    </main> : <main className="home">
      <section>
        <h1><span>D</span> Menswear</h1>
        <nav aria-label="D Menswear">
          {links.map(([icon,label,url]) => <a key={icon} href={url} target="_blank" rel="noreferrer">
            <ServiceIcon name={icon}/>{label}
          </a>)}
        </nav>
      </section>
      <SeatedGallery/>
    </main>}
    <footer><a href="https://adversecreation.in/" target="_blank" rel="noreferrer">
      <img src="/adverse-creation.svg" alt="Adverse Creation"/>
    </a></footer>
  </>;
}

createRoot(document.getElementById('root')).render(<App/>);
function ServiceIcon({ name }) {
  const shapes = {
    Google: <path fill="currentColor" d="M21.6 12.2c0-.7-.1-1.4-.2-2.1H12v3.9h5.4a4.6 4.6 0 0 1-2 3v2.5h3.2c1.9-1.8 3-4.3 3-7.3ZM12 22c2.7 0 5-.9 6.6-2.5L15.4 17c-.9.6-2 .9-3.4.9a6 6 0 0 1-5.6-4.1H3.1v2.6A10 10 0 0 0 12 22ZM6.4 13.8a6 6 0 0 1 0-3.6V7.6H3.1a10 10 0 0 0 0 8.8l3.3-2.6ZM12 6.1c1.5 0 2.8.5 3.8 1.5l2.9-2.9A9.7 9.7 0 0 0 12 2a10 10 0 0 0-8.9 5.6l3.3 2.6A6 6 0 0 1 12 6.1Z"/>,
    Instagram: <g fill="none" stroke="currentColor" strokeWidth="2"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none"/></g>,
    WhatsApp: <><path fill="none" stroke="currentColor" strokeWidth="1.8" d="M3 21l1.3-4.7A9 9 0 1 1 8 20Z"/><path fill="currentColor" d="M8.2 6.7c-.6 0-1.4.9-1.4 2.1 0 2.7 4.1 7.5 7.8 8.1 1.3.2 2.8-.6 3-1.7l.1-.8-3-1.5-1.1 1.3c-1.5-.6-3.1-2-3.9-3.5l1-1.3-1.3-2.7z"/></>
  };
  return <svg aria-hidden="true" width="24" height="24" viewBox="0 0 24 24">{shapes[name]}</svg>;
}




