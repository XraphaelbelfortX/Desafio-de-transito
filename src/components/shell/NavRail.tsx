import React from 'react';
import { ShieldCheck, Map, Camera, SlidersHorizontal, FileBarChart } from 'lucide-react';

export type Tela = 'mapa' | 'cameras' | 'simular' | 'relatorios';

const ITENS: { id: Tela; rotulo: string; icone: React.ElementType }[] = [
  { id: 'mapa', rotulo: 'Mapa', icone: Map },
  { id: 'cameras', rotulo: 'Câmeras', icone: Camera },
  { id: 'simular', rotulo: 'Simular', icone: SlidersHorizontal },
  { id: 'relatorios', rotulo: 'Relatórios', icone: FileBarChart },
];

interface Props {
  atual: Tela;
  onMudar: (t: Tela) => void;
}

/** Navegação: barra lateral no desktop (72px, Figma), barra de abas embaixo no celular. */
export const NavRail: React.FC<Props> = ({ atual, onMudar }) => (
  <nav aria-label="Navegação principal" className="order-last lg:order-none shrink-0 w-full lg:w-[72px] lg:h-full bg-gv-panel border-t lg:border-t-0 border-gv-border flex lg:flex-col items-center gap-1 lg:gap-3 px-2 lg:px-0 pt-1.5 lg:pt-4 pb-[max(0.375rem,env(safe-area-inset-bottom))]">
    <div className="hidden lg:flex w-8 h-8 rounded-lg bg-gv-cyan/15 border border-gv-cyan/40 items-center justify-center" title="Guardião Viário">
      <ShieldCheck className="w-5 h-5 text-gv-cyan" />
    </div>
    {ITENS.map((item) => {
      const Icone = item.icone;
      const ativo = item.id === atual;
      return (
        <button
          key={item.id}
          type="button"
          onClick={() => onMudar(item.id)}
          aria-current={ativo ? 'page' : undefined}
          className={`flex flex-col items-center gap-1 py-2 rounded-xl flex-1 lg:flex-none lg:w-14 transition active:scale-95 ${
            ativo ? 'bg-gv-cyan/15 text-gv-cyan' : 'text-gv-muted hover:text-gv-ink hover:bg-white/5'
          }`}
        >
          <Icone className="w-[22px] h-[22px]" />
          <span className="text-[10px] font-semibold">{item.rotulo}</span>
        </button>
      );
    })}
  </nav>
);
