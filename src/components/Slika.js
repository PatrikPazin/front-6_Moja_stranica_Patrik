import { useState } from 'react';

function Slika({ src, alt = "", ...ostalo }) {
  const [neuspjela, setNeuspjela] = useState(null);
  if (!src || neuspjela === src) return null;
  const adresa = src.startsWith("/") ? process.env.PUBLIC_URL + src : src;
  return <img src={adresa} alt={alt} loading="lazy" decoding="async" onError={() => setNeuspjela(src)} {...ostalo} />;
}

export default Slika;
