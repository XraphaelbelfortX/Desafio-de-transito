import React, { useEffect, useRef, useState } from 'react';
import { Plus } from 'lucide-react';
import { Incident } from '../types';
import { TacticalMap } from '../components/TacticalMap';
import { PaletaIntervencoes } from '../components/sim/PaletaIntervencoes';
import { PainelIntervencoes } from '../components/sim/PainelIntervencoes';
import type { IdCenario, Simulacao } from '../sim/useSimulacao';
import type { Assistente } from '../components/sim/Sugestoes';

interface Props {
  sim: Simulacao;
  assistente: Assistente;
  incidents: Incident[];
  onOpenStreetView: () => void;
}

/** Tela "Simular" (SimCity Tático do Figma): paleta à esquerda, mapa ao centro, painel de decisão à direita. */
export const TelaSimulacao: React.FC<Props> = ({ sim, assistente, incidents, onOpenStreetView }) => {
  const [cenarioAtivo, setCenarioAtivo] = useState<IdCenario | 'atual'>('atual');

  // Celular: o mapa fica sempre à vista e a paleta/painel abrem como folha embaixo dele
  const [aba, setAba] = useState<'mapa' | 'paleta' | 'painel'>('mapa');
  useEffect(() => {
    if (sim.modoColocar) setAba('mapa');
  }, [sim.modoColocar]);
  // Só um pedido novo de "ver no mapa" fecha a folha (o contador sobrevive à troca de tela)
  const focoInicial = useRef(sim.focoTick);
  useEffect(() => {
    if (sim.focoTick !== focoInicial.current) setAba('mapa');
  }, [sim.focoTick]);
  const folha = (id: typeof aba) => (aba === id ? 'block' : 'hidden');

  const abrirCenario = (id: IdCenario) => {
    setCenarioAtivo(id);
    sim.carregar(sim.cenarios[id] ?? []);
  };
  const novoCenario = () => {
    setCenarioAtivo('atual');
    sim.limpar();
  };

  return (
    <div className="flex flex-col h-full min-h-0">
      <header className="shrink-0 px-4 py-2 lg:px-5 lg:py-3 flex flex-wrap items-center justify-between gap-3 border-b border-gv-border">
        <div>
          <h1 className="text-base lg:text-lg font-bold text-gv-ink leading-tight">Simulação<span className="hidden lg:inline"> tática · Africanos × Vicente Venâncio</span></h1>
          <p className="hidden lg:block text-xs text-gv-muted">Arraste intervenções para o mapa. Custo e redução de risco recalculam na hora.</p>
        </div>
        <div className="flex items-center gap-1 bg-gv-card border border-gv-border rounded-xl p-1">
          {(['A', 'B'] as IdCenario[]).map((id) => (
            <button
              key={id}
              type="button"
              onClick={() => abrirCenario(id)}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition ${
                cenarioAtivo === id ? 'bg-gv-cyan/20 text-gv-cyan' : 'text-gv-muted hover:text-gv-ink'
              }`}
            >
              Cenário {id}
            </button>
          ))}
          <button
            type="button"
            onClick={novoCenario}
            className={`flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-semibold transition ${
              cenarioAtivo === 'atual' ? 'bg-gv-cyan/20 text-gv-cyan' : 'text-gv-muted hover:text-gv-ink'
            }`}
          >
            <Plus className="w-3.5 h-3.5" /> novo
          </button>
        </div>
      </header>

      <div className="flex-1 min-h-0 flex flex-col lg:flex-row lg:gap-3 lg:p-3 overflow-hidden">
        <aside className={`${folha('paleta')} lg:block w-full lg:w-[280px] shrink-0 lg:min-h-0 h-[62%] lg:h-auto`}>
          <PaletaIntervencoes sim={sim} assistente={assistente} />
        </aside>

        <div className="order-first lg:order-none flex-1 min-w-0 min-h-0">
          <TacticalMap incidents={incidents} onOpenStreetView={onOpenStreetView} sim={sim} assistente={assistente} />
        </div>

        <aside className={`${folha('painel')} lg:block w-full lg:w-[360px] shrink-0 lg:min-h-0 h-[62%] lg:h-auto`}>
          <PainelIntervencoes sim={sim} />
        </aside>

        <div className="lg:hidden order-last shrink-0 flex gap-1 p-1.5 bg-gv-panel border-t border-gv-border" role="tablist">
          {(
            [
              ['mapa', 'Mapa'],
              ['paleta', '+ Adicionar'],
              ['painel', `Resultado (${sim.intervencoes.length})`],
            ] as const
          ).map(([id, rotulo]) => (
            <button
              key={id}
              type="button"
              role="tab"
              aria-selected={aba === id}
              onClick={() => setAba(id)}
              className={`flex-1 py-2.5 rounded-lg text-xs font-bold transition active:scale-95 ${aba === id ? 'bg-gv-cyan text-gv-cyanink' : 'bg-gv-card text-gv-muted'}`}
            >
              {rotulo}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};
