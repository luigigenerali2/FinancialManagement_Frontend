import { Transacao } from './transacao.model';

export interface ResumoFinanceiro {
  mesReferencia: string;
  rendaMensal: number;
  totalReceitas: number;
  totalDespesas: number;
  totalEconomizado: number;
  saldoMensal: number;
  saldoAtual: number;
  transacoes: Transacao[];
}
