export enum TipoTransacao {
  RECEITA = 'RECEITA',
  DESPESA = 'DESPESA'
}

export interface Transacao {
  id?: number;
  tipo: TipoTransacao;
  descricao: string;
  valor: number;
  data: string;
  categoria?: string;
}
