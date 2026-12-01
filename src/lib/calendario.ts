import type { Turno } from '@/types';

export interface DadosEventoAgenda {
  titulo: string;
  descricao: string;
  local?: string;
  data: string; // YYYY-MM-DD
  turno: Turno;
}

function obterHorariosTurno(data: string, turno: Turno): { inicio: string; fim: string } {
  const dataLimpa = data.replace(/-/g, '');
  if (turno === 'MANHA') {
    return { inicio: `${dataLimpa}T080000`, fim: `${dataLimpa}T120000` };
  }
  if (turno === 'TARDE') {
    return { inicio: `${dataLimpa}T133000`, fim: `${dataLimpa}T180000` };
  }
  // INTEGRAL
  return { inicio: `${dataLimpa}T080000`, fim: `${dataLimpa}T180000` };
}

export function gerarUrlGoogleCalendar(evento: DadosEventoAgenda): string {
  const { inicio, fim } = obterHorariosTurno(evento.data, evento.turno);
  const params = new URLSearchParams({
    action: 'TEMPLATE',
    text: evento.titulo,
    dates: `${inicio}/${fim}`,
    details: evento.descricao,
    location: evento.local || 'Miracema do Tocantins - TO',
    ctz: 'America/Araguaina',
  });
  return `https://calendar.google.com/calendar/render?${params.toString()}`;
}

export function baixarArquivoICS(evento: DadosEventoAgenda): void {
  const { inicio, fim } = obterHorariosTurno(evento.data, evento.turno);
  const agora = new Date().toISOString().replace(/[-:]/g, '').split('.')[0] + 'Z';
  const conteudo = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Karleane Bezerra Braids Afro//Agenda//PT-BR',
    'BEGIN:VEVENT',
    `UID:kb-${Date.now()}@afrobraids.app`,
    `DTSTAMP:${agora}`,
    `DTSTART;TZID=America/Araguaina:${inicio}`,
    `DTEND;TZID=America/Araguaina:${fim}`,
    `SUMMARY:${evento.titulo}`,
    `DESCRIPTION:${evento.descricao.replace(/\n/g, '\\n')}`,
    `LOCATION:${evento.local || 'Miracema do Tocantins - TO'}`,
    'END:VEVENT',
    'END:VCALENDAR',
  ].join('\r\n');

  const blob = new Blob([conteudo], { type: 'text/calendar;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = 'agendamento-karleane-braids.ics';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}
