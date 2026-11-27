export const FUSO_STUDIO = 'America/Araguaina';

export function hojeISO(): string {
  return new Intl.DateTimeFormat('en-CA', {
    timeZone: FUSO_STUDIO,
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).format(new Date());
}

export function formatarDataBR(dataISO: string): string {
  const [ano, mes, dia] = dataISO.split('-');
  return `${dia}/${mes}/${ano}`;
}

export function isDomingo(dataISO: string): boolean {
  const [ano, mes, dia] = dataISO.split('-').map(Number);
  const date = new Date(ano, mes - 1, dia);
  return date.getDay() === 0;
}

export function tempoRestanteTrava2h(criadoEmISO: string): {
  expirado: boolean;
  texto: string;
  minutosRestantes: number;
} {
  const limiteMs = new Date(criadoEmISO).getTime() + 2 * 60 * 60 * 1000;
  const diffMs = limiteMs - Date.now();

  if (diffMs <= 0) {
    return { expirado: true, texto: 'Expirado', minutosRestantes: 0 };
  }

  const totalMin = Math.ceil(diffMs / 60000);
  const horas = Math.floor(totalMin / 60);
  const mins = totalMin % 60;

  return {
    expirado: false,
    texto: horas > 0 ? `Expira em ${horas}h ${mins.toString().padStart(2, '0')}m` : `Expira em ${mins}m`,
    minutosRestantes: totalMin,
  };
}