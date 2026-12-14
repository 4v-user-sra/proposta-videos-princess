import { useState } from 'react';
import { Check, Copy, RotateCcw, X } from 'lucide-react';
import {
  DEFAULT_PROPOSAL_CONFIG,
  ProposalConfig,
  buildShareableProposalUrl,
} from '../types/proposal';

interface ProposalCustomizerDrawerProps {
  isOpen: boolean;
  config: ProposalConfig;
  onChange: (next: ProposalConfig) => void;
  onClose: () => void;
}

export function ProposalCustomizerDrawer({
  isOpen,
  config,
  onChange,
  onClose,
}: ProposalCustomizerDrawerProps) {
  const [copied, setCopied] = useState(false);

  if (!isOpen) return null;

  const handleCopyShareLink = async () => {
    const shareUrl = buildShareableProposalUrl(config);
    try {
      await navigator.clipboard.writeText(shareUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      // Fallback if clipboard API is restricted
      window.history.replaceState(null, '', shareUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    }
  };

  const handleReset = () => {
    onChange(DEFAULT_PROPOSAL_CONFIG);
    const cleanUrl = window.location.pathname;
    window.history.replaceState(null, '', cleanUrl);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-black/65 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label="Personalizar dados da proposta"
    >
      <div className="w-full max-w-md h-full bg-[#2A0A1A] border-l border-[#D9A36A]/35 flex flex-col shadow-2xl">
        <div className="flex items-center justify-between px-6 py-5 border-b border-[#D9A36A]/20">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#F3D3A6]">
              Ajuste comercial · V4
            </p>
            <h2 className="text-lg font-semibold text-white mt-0.5">Personalizar proposta</h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="w-10 h-10 rounded-full flex items-center justify-center text-[#FFF6F8]/75 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
            aria-label="Fechar painel"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-6 py-5 space-y-5 text-sm">
          <div>
            <label className="block text-xs uppercase tracking-[0.16em] text-[#F3D3A6]/90 mb-1.5">
              Investimento total (R$)
            </label>
            <input
              type="number"
              min={0}
              step={50}
              value={config.investmentValue}
              onChange={(e) =>
                onChange({ ...config, investmentValue: Math.max(0, Number(e.target.value) || 0) })
              }
              className="w-full rounded-xl bg-[#4A0E2B]/65 border border-[#D9A36A]/40 px-3.5 py-2.5 text-white focus:border-[#F3D3A6] focus:outline-none tabular-nums"
            />
          </div>

          <div>
            <label className="block text-xs uppercase tracking-[0.16em] text-[#F3D3A6]/90 mb-1.5">
              Festa / Data do evento
            </label>
            <input
              type="text"
              value={config.eventLabel}
              onChange={(e) => onChange({ ...config, eventLabel: e.target.value })}
              placeholder="ex.: a Festa Prime de 15/11"
              className="w-full rounded-xl bg-[#4A0E2B]/65 border border-[#D9A36A]/40 px-3.5 py-2.5 text-white focus:border-[#F3D3A6] focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-xs uppercase tracking-[0.16em] text-[#F3D3A6]/90 mb-1.5">
              Horas e escopo da cobertura
            </label>
            <textarea
              rows={2}
              value={config.captureHours}
              onChange={(e) => onChange({ ...config, captureHours: e.target.value })}
              className="w-full rounded-xl bg-[#4A0E2B]/65 border border-[#D9A36A]/40 px-3.5 py-2.5 text-white focus:border-[#F3D3A6] focus:outline-none resize-none"
            />
          </div>

          <div>
            <label className="block text-xs uppercase tracking-[0.16em] text-[#F3D3A6]/90 mb-1.5">
              Equipamento e equipe
            </label>
            <textarea
              rows={3}
              value={config.captureTeam}
              onChange={(e) => onChange({ ...config, captureTeam: e.target.value })}
              className="w-full rounded-xl bg-[#4A0E2B]/65 border border-[#D9A36A]/40 px-3.5 py-2.5 text-white focus:border-[#F3D3A6] focus:outline-none resize-none"
            />
          </div>

          <div>
            <span className="block text-xs uppercase tracking-[0.16em] text-[#F3D3A6]/90 mb-2">
              Formato dos vídeos institucionais
            </span>
            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => onChange({ ...config, institutionalMode: 'two_videos' })}
                className={`px-3 py-2 rounded-lg text-xs font-medium border transition-colors cursor-pointer ${
                  config.institutionalMode === 'two_videos'
                    ? 'bg-[#E0157A] border-[#E0157A] text-white'
                    : 'bg-[#4A0E2B]/50 border-[#D9A36A]/35 text-[#FFF6F8]/80 hover:border-[#F3D3A6]'
                }`}
              >
                2 vídeos (Espaço + Equipe)
              </button>
              <button
                type="button"
                onClick={() => onChange({ ...config, institutionalMode: 'one_video' })}
                className={`px-3 py-2 rounded-lg text-xs font-medium border transition-colors cursor-pointer ${
                  config.institutionalMode === 'one_video'
                    ? 'bg-[#E0157A] border-[#E0157A] text-white'
                    : 'bg-[#4A0E2B]/50 border-[#D9A36A]/35 text-[#FFF6F8]/80 hover:border-[#F3D3A6]'
                }`}
              >
                1 vídeo unificado
              </button>
            </div>
          </div>

          <div>
            <label className="block text-xs uppercase tracking-[0.16em] text-[#F3D3A6]/90 mb-1.5">
              Condição de pagamento
            </label>
            <input
              type="text"
              value={config.paymentTerms}
              onChange={(e) => onChange({ ...config, paymentTerms: e.target.value })}
              className="w-full rounded-xl bg-[#4A0E2B]/65 border border-[#D9A36A]/40 px-3.5 py-2.5 text-white focus:border-[#F3D3A6] focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-xs uppercase tracking-[0.16em] text-[#F3D3A6]/90 mb-1.5">
              Prazo de entrega e validade
            </label>
            <input
              type="text"
              value={config.deliveryAndValidity}
              onChange={(e) => onChange({ ...config, deliveryAndValidity: e.target.value })}
              className="w-full rounded-xl bg-[#4A0E2B]/65 border border-[#D9A36A]/40 px-3.5 py-2.5 text-white focus:border-[#F3D3A6] focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-xs uppercase tracking-[0.16em] text-[#F3D3A6]/90 mb-1.5">
              WhatsApp para aprovação (com DDI)
            </label>
            <input
              type="text"
              value={config.whatsappNumber}
              onChange={(e) => onChange({ ...config, whatsappNumber: e.target.value })}
              placeholder="5511999999999"
              className="w-full rounded-xl bg-[#4A0E2B]/65 border border-[#D9A36A]/40 px-3.5 py-2.5 text-white focus:border-[#F3D3A6] focus:outline-none tabular-nums"
            />
          </div>

          <div>
            <label className="block text-xs uppercase tracking-[0.16em] text-[#F3D3A6]/90 mb-1.5">
              Rodapé · Cidade / Data / Squad
            </label>
            <input
              type="text"
              value={config.cityDate}
              onChange={(e) => onChange({ ...config, cityDate: e.target.value })}
              className="w-full rounded-xl bg-[#4A0E2B]/65 border border-[#D9A36A]/40 px-3.5 py-2.5 text-white focus:border-[#F3D3A6] focus:outline-none"
            />
          </div>
        </div>

        <div className="px-6 py-4 border-t border-[#D9A36A]/20 flex items-center gap-3">
          <button
            type="button"
            onClick={handleCopyShareLink}
            className="flex-1 inline-flex items-center justify-center gap-2 rounded-full bg-[#25D366] hover:bg-[#22c15d] text-[#082413] font-semibold text-xs uppercase tracking-[0.1em] py-3 px-4 transition-colors cursor-pointer whitespace-nowrap"
          >
            {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
            {copied ? 'Link copiado' : 'Copiar link da proposta'}
          </button>
          <button
            type="button"
            onClick={handleReset}
            className="inline-flex items-center justify-center gap-1.5 rounded-full border border-[#D9A36A]/45 text-[#F3D3A6] hover:bg-white/5 text-xs font-medium py-3 px-4 transition-colors cursor-pointer whitespace-nowrap"
            title="Restaurar padrão"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            Padrão
          </button>
        </div>
      </div>
    </div>
  );
}
