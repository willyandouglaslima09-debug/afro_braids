export function formatarBRL(valor: number): string {
  return new Intl.NumberFormat('pt-BR', {
    style: 'currency',
    currency: 'BRL',
  }).format(valor);
}

export function calcularSinal(valorTotal: number): number {
  return Number((valorTotal * 0.5).toFixed(2));
}

export function calcularCaixa5050(faturamentoConfirmado: number) {
  const metade = Number((faturamentoConfirmado * 0.5).toFixed(2));
  return {
    lucroLiquido: metade,
    reservaMaterial: metade,
  };
}