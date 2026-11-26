import React, { useState } from 'react';
import { X, Sparkles, MapPin, Camera } from 'lucide-react';
import { Incident } from '../types';
import { StreetViewReal } from './StreetViewReal';
import { PlantaOficial } from './PlantaOficial';
import type { Simulacao } from '../sim/useSimulacao';
import { INTERSECTION_CENTER } from '../data/mockData';

interface StreetViewModalProps {
  isOpen: boolean;
  onClose: () => void;
  incidents: Incident[];
  sim: Simulacao;
}

export const StreetViewModal: React.FC<StreetViewModalProps> = ({ isOpen, onClose, incidents, sim }) => {
  // Abre na planta, onde dá para desenhar as intervenções; a foto real fica na outra aba.
  const [fonte, setFonte] = useState<'planta' | 'real'>('planta');

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-gv-border/75 backdrop-blur-sm sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="street-view-title"
    >
      <div className="bg-gv-card w-full h-[100dvh] sm:h-auto flex flex-col pt-[env(safe-area-inset-top)] pb-[env(safe-area-inset-bottom)] sm:p-0 sm:rounded-2xl max-w-6xl overflow-hidden shadow-2xl sm:border border-gv-border animate-toast">
        {/* Header */}
        <div className="bg-gv-panel text-white px-4 py-2.5 sm:px-6 sm:py-4 flex gap-2 items-center justify-between border-b border-gv-border">
          <div>
            <div className="hidden sm:flex items-center gap-2 text-xs font-semibold text-gv-cyan uppercase tracking-wider">
              <Sparkles className="w-3.5 h-3.5" />
              <span>{fonte === 'planta' ? 'Desenho em escala — atualiza o cálculo ao vivo' : 'Contexto real da rua — não altera a simulação'}</span>
            </div>
            <h3 id="street-view-title" className="text-sm sm:text-lg font-bold mt-0.5 flex items-center gap-2">
              <MapPin className="w-4 h-4 text-gv-red" />
              Av. dos Africanos × Av. Vicente Venâncio de Queiroga
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-2 rounded-lg bg-gv-panel/80 hover:bg-gv-panel text-gv-muted hover:text-white transition"
            aria-label="Fechar modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Fonte da imagem: foto real do Google Street View, ou a planta (vista de cima) */}
        <div className="bg-gv-panel px-3 py-2 sm:px-6 sm:py-3 border-b border-gv-border flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <span className="text-xs font-semibold text-gv-muted hidden sm:flex items-center gap-1.5">
              <Camera className="w-4 h-4 text-gv-cyan" />
              Fonte da imagem:
            </span>
            <div className="inline-flex rounded-lg p-0.5 bg-gv-border">
              <button
                type="button"
                onClick={() => setFonte('planta')}
                className={`px-3 py-1 text-xs font-semibold rounded-md transition ${
                  fonte === 'planta' ? 'bg-gv-cyan text-gv-cyanink shadow-sm' : 'text-gv-muted hover:text-gv-ink'
                }`}
              >
                Planta<span className="hidden sm:inline"> (SMTT): desenhar</span>
              </button>
              <button
                type="button"
                onClick={() => setFonte('real')}
                className={`px-3 py-1 text-xs font-semibold rounded-md transition ${
                  fonte === 'real' ? 'bg-gv-cyan text-gv-cyanink shadow-sm' : 'text-gv-muted hover:text-gv-ink'
                }`}
              >
                Foto da rua<span className="hidden sm:inline"> (Street View)</span>
              </button>
            </div>
          </div>
          <div className="hidden sm:block text-xs text-gv-muted font-mono">
            Coordenadas: {INTERSECTION_CENTER.lat}, {INTERSECTION_CENTER.lng}
          </div>
        </div>

        {/* Viewport: foto real do Google Street View, ou a planta oficial de sinalização da SMTT */}
        <div className="flex-1 min-h-0 sm:flex-none">
        {fonte === 'real' ? (
          <StreetViewReal centro={INTERSECTION_CENTER} incidents={incidents} intervencoes={sim.intervencoes} />
        ) : (
          <PlantaOficial sim={sim} />
        )}
        </div>

        {/* Rodapé */}
        <div className="hidden sm:flex p-4 bg-gv-panel flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-xs text-gv-muted">
            {fonte === 'planta'
              ? 'Desenho em escala sobre a planta oficial da SMTT. Cada item vira uma intervenção real: acompanhe o efeito no risco na aba Simular.'
              : 'Pins: cor da zona para cada intervenção real colocada, e a cor da severidade para cada ocorrência.'}
          </p>
          <button
            type="button"
            onClick={onClose}
            className="w-full sm:w-auto px-5 py-2 rounded-xl bg-gv-panel hover:bg-gv-cyan text-white hover:text-gv-cyanink font-semibold text-xs transition shadow shrink-0"
          >
            Voltar ao Dashboard Tático
          </button>
        </div>
      </div>
    </div>
  );
};
