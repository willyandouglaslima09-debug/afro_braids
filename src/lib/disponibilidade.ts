import { SlotOcupado, TipoBloqueio, Turno } from '@/types';
import { hojeISO, isDomingo } from './datas';

export interface StatusDia {
  disponivel: boolean;
  turnosLivres: Turno[];
  motivoIndisponivel?: string;
}

export function verificarDisponibilidadeDia(
  dataISO: string,
  tipoBloqueio: TipoBloqueio,
  slotsOcupados: SlotOcupado[]
): StatusDia {
  if (dataISO < hojeISO()) {
    return { disponivel: false, turnosLivres: [], motivoIndisponivel: 'Data passada' };
  }

  if (isDomingo(dataISO)) {
    return { disponivel: false, turnosLivres: [], motivoIndisponivel: 'Domingo (fechado)' };
  }

  const ocupadosNoDia = slotsOcupados.filter((s) => s.data === dataISO);
  const temIntegral = ocupadosNoDia.some((s) => s.turno === 'INTEGRAL');
  const temManha = ocupadosNoDia.some((s) => s.turno === 'MANHA');
  const temTarde = ocupadosNoDia.some((s) => s.turno === 'TARDE');

  if (temIntegral || (temManha && temTarde)) {
    return { disponivel: false, turnosLivres: [], motivoIndisponivel: 'Agenda lotada' };
  }

  // Serviço DIA_INTEIRO (8h) exige dia 100% livre
  if (tipoBloqueio === 'DIA_INTEIRO') {
    if (temManha || temTarde) {
      return { disponivel: false, turnosLivres: [], motivoIndisponivel: 'Sem período integral livre' };
    }
    return { disponivel: true, turnosLivres: ['INTEGRAL'] };
  }

  // Serviço TURNO permite Manhã e/ou Tarde
  const turnosLivres: Turno[] = [];
  if (!temManha) turnosLivres.push('MANHA');
  if (!temTarde) turnosLivres.push('TARDE');

  return {
    disponivel: turnosLivres.length > 0,
    turnosLivres,
  };
}