return (
    <div
      className="fixed inset-0 z-[100] flex items-end justify-center bg-black/75 p-0 backdrop-blur-[2px] sm:items-center sm:p-4"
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
        className="relative max-h-[94dvh] w-full max-w-2xl overflow-y-auto rounded-t-[1.5rem] border border-areia/15 bg-terra-fundo p-4 text-areia-claro shadow-2xl sm:max-h-[90vh] sm:rounded-[1.5rem] sm:p-6"
      >
        <div className="sticky top-0 z-10 -mx-4 -mt-4 flex items-start justify-between gap-4 border-b border-areia/10 bg-terra-fundo/95 px-4 py-4 backdrop-blur sm:-mx-6 sm:-mt-6 sm:px-6">
          <div className="min-w-0">
            <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-fogo">Karleane Bezerra Braids Afro</p>
            <h2 id="titulo-modal-agendamento" className="mt-1 font-display text-2xl font-bold leading-tight text-areia-claro">
              Agendar atendimento
            </h2>
            <p id="descricao-modal-agendamento" className="mt-1 truncate text-xs text-areia/70">{tituloServico}</p>
          </div>
          <button
            type="button"
            onClick={handleClose}
            aria-label="Fechar agendamento"
            className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-areia/15 bg-terra text-areia-claro transition hover:bg-bordo/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-fogo"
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
                        concluido ? 'bg-liberdade text-white' : ativo ? 'bg-fogo text-white' : 'bg-areia/10 text-areia/60',
                      ].join(' ')}
                    >
                      {concluido ? <Check className="h-4 w-4" aria-hidden="true" /> : passo.numero}
                    </span>
                    <span className={['truncate text-[11px] font-bold sm:text-xs', ativo ? 'text-areia-claro' : 'text-areia/55'].join(' ')}>
                      {passo.titulo}
                    </span>
                  </div>
                  <span className={['mt-2 block h-1 rounded-full', concluido ? 'bg-liberdade' : ativo ? 'bg-fogo' : 'bg-areia/10'].join(' ')} />
                </li>
              );
            })}
          </ol>

          {erro && etapa !== 2 && (
            <p role="alert" className="mb-4 rounded-xl border border-bordo/60 bg-bordo/30 px-3 py-2.5 text-sm font-medium text-areia-claro">
              {erro}
            </p>
          )}

          {carregandoCatalogo ? (
            <div role="status" aria-live="polite" className="flex min-h-48 flex-col items-center justify-center gap-3 text-center text-sm text-areia/70">
              <span className="h-8 w-8 animate-spin rounded-full border-2 border-areia/20 border-t-fogo" aria-hidden="true" />
              Consultando agenda e configurações...
            </div>
          ) : !servicoAtual ? (
            <div className="rounded-2xl border border-bordo/40 bg-terra p-5 text-center">
              <p className="text-sm font-semibold text-areia-claro">Não foi possível iniciar este agendamento.</p>
              <p className="mt-1 text-sm text-areia/70">{erro || 'O serviço não está disponível no momento.'}</p>
              <Button type="button" className="mt-4" onClick={handleClose}>Fechar</Button>
            </div>
          ) : etapa === 1 ? (
            <div className="space-y-5">
              <div>
                <h3 className="font-display text-2xl font-bold text-areia-claro">Escolha sua data</h3>
                <p className="mt-1 text-sm text-areia/75">
                  Atendimentos de segunda a sábado. Domingos e períodos ocupados ficam indisponíveis.
                </p>
              </div>

              <div className="rounded-2xl border border-areia/15 bg-terra p-3 sm:p-4">
                <Calendario
                  tipoBloqueio={servicoAtual.tipo_bloqueio}
                  slotsOcupados={slotsOcupados}
                  dataSelecionada={dataSelecionada}
                  turnoSelecionado={turnoSelecionado}
                  onSelecionar={selecionarDataEturno}
                />
              </div>

              <div className="flex flex-col-reverse gap-2 border-t border-areia/10 pt-4 sm:flex-row sm:items-center sm:justify-between">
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

        <div className="border-t border-areia/10 pt-3 text-center">
          <p className="text-[11px] leading-relaxed text-areia/55">
            Material incluso no valor do serviço • Sinal de 50% via Pix • Confirmação após conferência do comprovante
          </p>
        </div>
      </div>
    </div>
  );
