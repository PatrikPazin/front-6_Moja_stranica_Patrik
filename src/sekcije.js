import { useSyncExternalStore } from 'react';

let aktivna = null;
const slusaci = new Set();

export const postaviAktivnu = v => {
  if (v === aktivna) return;
  aktivna = v;
  slusaci.forEach(f => f());
};
const pretplata = f => { slusaci.add(f); return () => slusaci.delete(f); };
export const useAktivnaSekcija = () => useSyncExternalStore(pretplata, () => aktivna);
