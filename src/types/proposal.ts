export interface ProposalConfig {
  eventLabel: string;
  captureHours: string;
  captureTeam: string;
  institutionalMode: 'two_videos' | 'one_video';
  investmentValue: number;
  paymentTerms: string;
  deliveryAndValidity: string;
  whatsappNumber: string;
  cityDate: string;
}

export const DEFAULT_PROPOSAL_CONFIG: ProposalConfig = {
  eventLabel: 'a próxima Festa Prime',
  captureHours:
    'Cobertura completa de 4 horas do evento, acompanhando chegada, camarim, entrada triunfal, parabéns e bastidores',
  captureTeam:
    'Captação cinematográfica em 4K com câmera principal estabilizada + captação vertical dedicada (Reels/Stories), áudio ambiente e iluminação portátil quente',
  institutionalMode: 'two_videos',
  investmentValue: 3800,
  paymentTerms: '50% na aprovação da proposta + 50% na entrega dos materiais',
  deliveryAndValidity: 'Entrega em até 10 dias úteis após o evento · Proposta válida por 7 dias',
  whatsappNumber: '5511999999999',
  cityDate: 'Nunes & Co · Squad On Fire',
};

const STORAGE_KEY = 'princess_house_v4_proposal_v1';

export function loadProposalConfig(): ProposalConfig {
  try {
    const params = new URLSearchParams(window.location.search);
    const encoded = params.get('p');
    if (encoded) {
      const parsed = JSON.parse(decodeURIComponent(escape(atob(encoded))));
      return { ...DEFAULT_PROPOSAL_CONFIG, ...parsed };
    }
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      const parsed = JSON.parse(stored);
      return { ...DEFAULT_PROPOSAL_CONFIG, ...parsed };
    }
  } catch {
    // Ignore malformed query/storage state and fall back cleanly
  }
  return DEFAULT_PROPOSAL_CONFIG;
}

export function saveProposalConfig(config: ProposalConfig): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(config));
  } catch {
    // Ignore storage quota issues
  }
}

export function buildShareableProposalUrl(config: ProposalConfig): string {
  const payload = btoa(unescape(encodeURIComponent(JSON.stringify(config))));
  const url = new URL(window.location.href);
  url.searchParams.set('p', payload);
  return url.toString();
}

export function buildWhatsAppLink(config: ProposalConfig): string {
  const digits = config.whatsappNumber.replace(/\D/g, '') || '5511999999999';
  const formattedPrice = config.investmentValue.toLocaleString('pt-BR');
  const message = `Olá! Aprovamos a proposta de Captação Audiovisual da Princess House (${config.eventLabel}) no valor de R$ ${formattedPrice},00 com a V4 Company.`;
  return `https://wa.me/${digits}?text=${encodeURIComponent(message)}`;
}
