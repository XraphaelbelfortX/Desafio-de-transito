import { useSyncExternalStore } from 'react';

/** Mesmo corte do `lg:` do Tailwind: abaixo disso o app vira layout de celular. */
const consulta = window.matchMedia('(max-width: 1023px)');
const assinar = (f: () => void) => {
  consulta.addEventListener('change', f);
  return () => consulta.removeEventListener('change', f);
};

export const useMobile = () => useSyncExternalStore(assinar, () => consulta.matches);
