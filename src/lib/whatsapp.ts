import { formatarDataBR } from './datas';
import { formatarBRL } from './dinheiro';
import { Turno } from '@/types';

const LABEL_TURNO: Record<Turno, string> = {
  INTEGRAL: 'Dia inteiro (8h)',
  MANHA: 'Turno da Manhã',
  TARDE: 'Turno da Tarde',
};

export function gerarLinkComprovanteCliente(params: {
  whatsappStudio: string;
  clienteNome: string;
  modelo: string;
  variacao: string;
  corFibra: string;
  dataISO: string;
  turno: Turno;
  valorTotal: number;
  valorSinal: number;
}): string {
  const fone = params.whatsappStudio.replace(/\D/g, '');
  const msg = [
    `Olá Karleane! Acabei de fazer minha pré-reserva pelo site:`,
    ``,
    `*Cliente:* ${params.clienteNome}`,
    `*Estilo:* ${params.modelo} (${params.variacao})`,
    `*Cor da Fibra:* ${params.corFibra}`,
    `*Data:* ${formatarDataBR(params.dataISO)} • ${LABEL_TURNO[params.turno]}`,
    `*Valor Total:* ${formatarBRL(params.valorTotal)} (Material incluso)`,
    `*Sinal (50%):* ${formatarBRL(params.valorSinal)}`,
    ``,
    `Segue em anexo o comprovante do Pix e uma foto de inspiração!`,
  ].join('\n');

  return `https://wa.me/${fone}?text=${encodeURIComponent(msg)}`;
}

export function gerarLinkLembreteAdmin(params: {
  clienteWhatsapp: string;
  clienteNome: string;
  modelo: string;
  variacao: string;
  dataISO: string;
  turno: Turno;
}): string {
  const digits = params.clienteWhatsapp.replace(/\D/g, '');
  const fone = digits.startsWith('55') ? digits : `55${digits}`;

  const msg = [
    `Olá *${params.clienteNome}*, tudo bem? Aqui é a Karleane Bezerra Braids Afro!`,
    ``,
    `Passando para confirmar seu atendimento:`,
    `*Data:* ${formatarDataBR(params.dataISO)} (${LABEL_TURNO[params.turno]})`,
    `*Estilo:* ${params.modelo} - ${params.variacao}`,
    `*Local:* Estúdio Karleane Bezerra — Palmas/TO`,
    ``,
    `*Checklist obrigatório antes de vir:*`,
    `1. Lave bem o couro cabeludo e hidrate os fios;`,
    `2. Enxágue 100% (sem creme ou óleo acumulado);`,
    `3. Venha com o cabelo completamente seco.`,
    ``,
    `Te espero!`,
  ].join('\n');

  return `https://wa.me/${fone}?text=${encodeURIComponent(msg)}`;
}