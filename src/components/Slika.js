import { useState } from 'react';

// Slika s osiguranjem: ako se ne može učitati (nema datoteke ili vanjski izvor ne radi),
// ne prikazuje se samo ta slika, a ostatak stranice radi normalno.
// Koristi se umjesto <img>, s istim svojstvima. alt (opis slike) uvijek upiši.
function Slika({ src, alt = "", ...ostalo }) {
  const [neuspjela, setNeuspjela] = useState(null); // pamti adresu koja nije uspjela
  if (!src || neuspjela === src) return null;
  // putanje iz public mape ("/images/...") dobivaju ispred podmapu iz "homepage" (package.json)
  const adresa = src.startsWith("/") ? process.env.PUBLIC_URL + src : src;
  // loading="lazy": slike se učitavaju tek kad im se stranica približi (brže prvo učitavanje)
  return <img src={adresa} alt={alt} loading="lazy" decoding="async" onError={() => setNeuspjela(src)} {...ostalo} />;
}

export default Slika;
