'use client';

import React, { useCallback, useEffect, useRef, useState } from 'react';
import { CalendarDays, Check, ChevronLeft, X } from 'lucide-react';
import type { ConfiguracaoStudio, Servico, SlotOcupado, Turno } from '@/types';
import { carregarCatalogoPublico, criarPreAgendamento } from '@/lib/repositorio';
import { verificarDisponibilidadeDia } from '@/lib/disponibilidade';
import { calcularSinal } from '@/lib/dinheiro';
import { INITIAL_CONFIG } from '@/data/mock';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import { Calendario } from './Calendario';
import { PassoDados, type DadosClienteForm } from './PassoDados';
import { PassoPix } from './PassoPix';

export interface AgendamentoModalProps {
  open: boolean;
  servico: Servico | null;
  onClose: () => void;
}

const PASSOS = [
  { numero: 1, titulo: 'Data e turno' },
  { numero: 2, titulo: 'Seus dados' },
  { numero: 3, titulo: 'Pix' },
] as const;

const DADOS_VAZIOS: DadosClienteForm = {
  clienteNome: '',
  clienteWhatsapp: '',
  corFibra: 'Preto 1',
  consentimentoLgpd: false,
};

export function AgendamentoModal({ open, servico, onClose }: AgendamentoModalProps) {
  const dialogRef = useRef<HTMLDivElement>(null);
  const salvandoRef = useRef(false);
  const [etapa, setEtapa] = useState<1 | 2 | 3>(1);
  const [servicoAtual, setServicoAtual] = useState<Servico | null>(servico);
  const [config, setConfig] = useState<ConfiguracaoStudio>(INITIAL_CONFIG);
  const [slotsOcupados, setSlotsOcupados] = useState<SlotOcupado[]>([]);
  const [dataSelecionada, setDataSelecionada] = useState<string | null>(null);
  const [turnoSelecionado, setTurnoSelecionado] = useState<Turno | null>(null);
  const [dadosCliente, setDadosCliente] = useState<DadosClienteForm>(DADOS_VAZIOS);
  const [carregandoCatalogo, setCarregandoCatalogo] = useState(false);
  const [salvando, setSalvando] = useState(false);
  const [erro, setErro] = useState<string | null>(null);

  const handleClose = useCallback(() => {
    if (salvandoRef.current) return;
    onClose();
  }, [onClose]);

  useEffect(() => {
    if (!open || !servico) return;

    let cancelado = false;
    setEtapa(1);
    setServicoAtual(servico);
    setConfig(INITIAL_CONFIG);
    setSlotsOcupados([]);
    setDataSelecionada(null);
    setTurnoSelecionado(null);
    setDadosCliente(DADOS_VAZIOS);
    setErro(null);
    setCarregandoCatalogo(true);

    async function carregarDadosIniciais() {
      try {
        const dados = await carregarCatalogoPublico();
        if (cancelado) return;

        const servicoAtualizado = dados.servicos.find((item) => item.id === servico.id && item.ativo);
        if (!servicoAtualizado) {
          setServicoAtual(null);
          setErro('Este serviço não está disponível no catálogo neste momento. Feche a janela e atualize a página.');
          return;
        }

        setServicoAtual(servicoAtualizado);
        setConfig(dados.config || INITIAL_CONFIG);
        setSlotsOcupados(dados.slotsOcupados || []);
      } catch {
        if (!cancelado) {
          setErro('Não foi possível carregar a agenda agora. Tente novamente.');
        }
      } finally {
        if (!cancelado) setCarregandoCatalogo(false);
      }
    }

    void carregarDadosIniciais();
    return () => {
      cancelado = true;
    };
  }, [open, servico?.id]);

  useEffect(() => {
    if (!open) return;

    const elementoAnterior = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    const overflowAnterior = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const frame = window.requestAnimationFrame(() => {
      const primeiroControle = dialogRef.current?.querySelector<HTMLElement>(
        'button:not([disabled]), a[href], input:not([disabled]), [tabindex]:not([tabindex="-1"])'
      );
      primeiroControle?.focus();
    });

    function controlarTeclado(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        event.preventDefault();
        handleClose();
        return;
      }

      if (event.key !== 'Tab' || !dialogRef.current) return;
      const focaveis = Array.from(
        dialogRef.current.querySelectorAll<HTMLElement>(
          'button:not([disabled]), a[href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'
        )
      ).filter((elemento) => elemento.offsetParent !== null);

      if (focaveis.length === 0) return;
      const primeiro = focaveis[0];
      const ultimo = focaveis[focaveis.length - 1];

      if (event.shiftKey && document.activeElement === primeiro) {
        event.preventDefault();
        ultimo.focus();
      } else if (!event.shiftKey && document.activeElement === ultimo) {
        event.preventDefault();
        primeiro.focus();
      }
    }

    document.addEventListener('keydown', controlarTeclado);
    return () => {
      window.cancelAnimationFrame(frame);
      document.removeEventListener('keydown', controlarTeclado);
      document.body.style.overflow = overflowAnterior;
      elementoAnterior?.focus();
    };
  }, [open, handleClose]);

  function selecionarDataEturno(dataISO: string, turno: Turno) {
    setDataSelecionada(dataISO);
    setTurnoSelecionado(turno);
    setErro(null);
  }

  async function handleAvancarDados(dados: DadosClienteForm) {
    if (!servicoAtual || !dataSelecionada || !turnoSelecionado || salvandoRef.current) return;

    salvandoRef.current = true;
    setSalvando(true);
    setErro(null);

    try {
      // Reconsulta antes de gravar para reduzir o risco de usar uma disponibilidade desatualizada.
      const agendaAtualizada = await carregarCatalogoPublico();
      const statusAtual = verificarDisponibilidadeDia(
        dataSelecionada,
        servicoAtual.tipo_bloqueio,
        agendaAtualizada.slotsOcupados
      );

      if (!statusAtual.disponivel || !statusAtual.turnosLivres.includes(turnoSelecionado)) {
        setSlotsOcupados(agendaAtualizada.slotsOcupados);
        setErro('Esse período acabou de ser ocupado. Escolha outra data ou turno no calendário.');
        setEtapa(1);
        setDataSelecionada(null);
        setTurnoSelecionado(null);
        return;
      }

      const valorSinal = calcularSinal(servicoAtual.preco_total);
      const resultado = await criarPreAgendamento({
        servico_id: servicoAtual.id,
        cliente_nome: dados.clienteNome,
        cliente_whatsapp: dados.clienteWhatsapp,
        cor_fibra: dados.corFibra,
        data_agendamento: dataSelecionada,
        turno: turnoSelecionado,
        valor_total: servicoAtual.preco_total,
        valor_sinal: valorSinal,
      });

      if (!resultado.ok) {
        setErro(resultado.erro || 'Não foi possível registrar seu pré-agendamento. Tente novamente.');
        return;
      }

      setDadosCliente(dados);
      setConfig(agendaAtualizada.config || config);
      setSlotsOcupados([
        ...agendaAtualizada.slotsOcupados,
        { data: dataSelecionada, turno: turnoSelecionado, origem: 'AGENDAMENTO' },
      ]);
      setEtapa(3);
    } catch (error) {
      const mensagem = error instanceof Error ? error.message : 'Ocorreu um erro ao registrar sua pré-reserva.';
      setErro(mensagem);
    } finally {
      salvandoRef.current = false;
      setSalvando(false);
    }
  }

  if (!open || !servico) return null;

  const tituloServico = servicoAtual ? `${servicoAtual.nome} — ${servicoAtual.variacao}` : `${servico.nome} — ${servico.variacao}`;

  return (
    <div
      className="fixed inset-0 z-[100] flex items-end justify-center bg-terra/65 p-0 backdrop-blur-[2px] sm:items-center sm:p-4"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) handleClose();
      }}
    >
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="titulo-modal-agendamento"
        aria-describedby="descricao-modal-agendamento"
        className="relative max-h-[94dvh] w-full max-w-2xl overflow-y-auto rounded-t-[1.5rem] border border-terra/15 bg-areia p-4 shadow-2xl sm:max-h-[90vh] sm:rounded-[1.5rem] sm:p-6"
      >
        <div className="sticky top-0 z-10 -mx-4 -mt-4 flex items-start justify-between gap-4 border-b border-terra/10 bg-areia/95 px-4 py-4 backdrop-blur sm:-mx-6 sm:-mt-6 sm:px-6">
          <div className="min-w-0">
            <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-raiz">Karleane Bezerra Braids Afro</p>
            <h2 id="titulo-modal-agendamento" className="mt-1 font-display text-2xl font-bold leading-tight text-terra">
              Agendar atendimento
            </h2>
            <p id="descricao-modal-agendamento" className="mt-1 truncate text-xs text-terra/70">{tituloServico}</p>
          </div>
          <button
            type="button"
            onClick={handleClose}
            aria-label="Fechar agendamento"
            className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-terra/15 bg-areia-claro text-terra transition hover:bg-areia focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-fogo"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        <div className="py-5">
          <ol aria-label="Etapas do agendamento" className="mb-6 grid grid-cols-3 gap-2">
            {PASSOS.map((passo) => {
              const concluido = etapa > passo.numero;
              const ativo = etapa === passo.numero;
              return (
                <li key={passo.numero} aria-current={ativo ? 'step' : undefined} className="min-w-0">
                  <div className="flex items-center gap-2">
                    <span
                      className={[
                        'flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-xs font-bold',
                        concluido ? 'bg-liberdade text-white' : ativo ? 'bg-fogo text-white' : 'bg-terra/10 text-terra/60',
                      ].join(' ')}
                    >
                      {concluido ? <Check className="h-4 w-4" aria-hidden="true" /> : passo.numero}
                    </span>
                    <span className={['truncate text-[11px] font-bold sm:text-xs', ativo ? 'text-terra' : 'text-terra/55'].join(' ')}>
                      {passo.titulo}
                    </span>
                  </div>
                  <span className={['mt-2 block h-1 rounded-full', concluido ? 'bg-liberdade' : ativo ? 'bg-fogo' : 'bg-terra/10'].join(' ')} />
                </li>
              );
            })}
          </ol>

          {erro && etapa !== 2 && (
            <p role="alert" className="mb-4 rounded-xl border border-raiz/25 bg-raiz/5 px-3 py-2.5 text-sm font-medium text-raiz">
              {erro}
            </p>
          )}

          {carregandoCatalogo ? (
            <div role="status" aria-live="polite" className="flex min-h-48 flex-col items-center justify-center gap-3 text-center text-sm text-terra/70">
              <span className="h-8 w-8 animate-spin rounded-full border-2 border-terra/20 border-t-fogo" aria-hidden="true" />
              Consultando agenda e configurações...
            </div>
          ) : !servicoAtual ? (
            <div className="rounded-2xl border border-raiz/20 bg-areia-claro p-5 text-center">
              <p className="text-sm font-semibold text-raiz">Não foi possível iniciar este agendamento.</p>
              <p className="mt-1 text-sm text-terra/70">{erro || 'O serviço não está disponível no momento.'}</p>
              <Button type="button" className="mt-4" onClick={handleClose}>Fechar</Button>
            </div>
          ) : etapa === 1 ? (
            <div className="space-y-5">
              <div>
                <h3 className="font-display text-2xl font-bold text-terra">Escolha sua data</h3>
                <p className="mt-1 text-sm text-terra/75">
                  Atendimentos de segunda a sábado. Domingos e períodos ocupados ficam indisponíveis.
                </p>
              </div>

              <div className="rounded-2xl border border-terra/15 bg-areia-claro p-3 sm:p-4">
                <Calendario
                  tipoBloqueio={servicoAtual.tipo_bloqueio}
                  slotsOcupados={slotsOcupados}
                  dataSelecionada={dataSelecionada}
                  turnoSelecionado={turnoSelecionado}
                  onSelecionar={selecionarDataEturno}
                />
              </div>

              <div className="flex flex-col-reverse gap-2 border-t border-terra/10 pt-4 sm:flex-row sm:items-center sm:justify-between">
                <Button type="button" variant="ghost" onClick={handleClose} leftIcon={<ChevronLeft className="h-4 w-4" />}>
                  Voltar ao catálogo
                </Button>
                <Button
                  type="button"
                  size="lg"
                  disabled={!dataSelecionada || !turnoSelecionado}
                  onClick={() => {
                    setErro(null);
                    setEtapa(2);
                  }}
                  rightIcon={<CalendarDays className="h-4 w-4" />}
                >
                  Continuar para seus dados
                </Button>
              </div>
            </div>
          ) : etapa === 2 ? (
            <PassoDados
              dadosIniciais={dadosCliente}
              carregando={salvando}
              erroGeral={erro}
              onVoltar={() => {
                setErro(null);
                setEtapa(1);
              }}
              onAvancar={handleAvancarDados}
            />
          ) : (
            <PassoPix
              servico={servicoAtual}
              config={config}
              clienteNome={dadosCliente.clienteNome}
              clienteWhatsapp={dadosCliente.clienteWhatsapp}
              corFibra={dadosCliente.corFibra}
              dataISO={dataSelecionada!}
              turno={turnoSelecionado!}
            />
          )}
        </div>

        <div className="border-t border-terra/10 pt-3 text-center">
          <p className="text-[11px] leading-relaxed text-terra/55">
            Material incluso no valor do serviço • Sinal de 50% via Pix • Confirmação após conferência do comprovante
          </p>
        </div>
      </div>
    </div>
  );
}
