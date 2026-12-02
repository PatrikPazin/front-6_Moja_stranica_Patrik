import { kontakt } from './data';

export const mailtoAdresa = `mailto:${kontakt.email}`;

export async function posaljiUpit({ ime, email, telefon, opis }) {
  let odgovor;
  try {
    odgovor = await fetch("/api/upit", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ime, email, telefon, opis }),
    });
  } catch {
    throw new Error("Poslužitelj nije dostupan. Pokušajte kasnije.");
  }
  if (!odgovor.ok) {
    const { greska } = await odgovor.json().catch(() => ({}));
    throw new Error(greska || "Upit nije poslan. Pokušajte ponovno.");
  }
}
