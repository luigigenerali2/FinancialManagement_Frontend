export interface Objetivo {
  id?: number;
  descricao: string;
  valorTotal: number;
  valorEconomizado?: number;
  mesesParaAtingir: number;
  ativo?: boolean;
}

export interface ProjecaoObjetivo {
  objetivoId: number;
  descricao: string;
  valorTotal: number;
  valorEconomizado: number;
  valorFaltante: number;
  percentualAtingido: number;
  mesesDesejados: number;
  mesesRestantesCalculado: number;
  economizarPorMes: number;
  dataPrevisaoConclusao: string;
  objetivoViavel: boolean;
  mensagem: string;
}
