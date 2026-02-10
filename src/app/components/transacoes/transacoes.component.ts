import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TransacaoService } from '../../services/transacao.service';
import { Transacao, TipoTransacao } from '../../models/transacao.model';

@Component({
  selector: 'app-transacoes',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './transacoes.component.html',
  styleUrls: ['./transacoes.component.scss']
})
export class TransacoesComponent implements OnInit {
  transacoes: Transacao[] = [];
  transacaoForm: Transacao = this.novaTransacao();
  editando = false;
  loading = false;
  error = '';
  success = '';
  tiposTransacao = Object.values(TipoTransacao);

  constructor(private transacaoService: TransacaoService) {}

  ngOnInit(): void {
    this.carregarTransacoes();
  }

  novaTransacao(): Transacao {
    return {
      tipo: TipoTransacao.DESPESA,
      descricao: '',
      valor: 0,
      data: new Date().toISOString().split('T')[0],
      categoria: ''
    };
  }

  carregarTransacoes(): void {
    this.loading = true;
    this.transacaoService.listarTodas().subscribe({
      next: (transacoes) => {
        this.transacoes = transacoes.sort((a, b) => 
          new Date(b.data).getTime() - new Date(a.data).getTime()
        );
        this.loading = false;
        console.log('✅ Transações carregadas:', transacoes.length);
      },
      error: (err) => {
        this.error = 'Erro ao carregar transações';
        this.loading = false;
        console.error(err);
      }
    });
  }

  salvar(): void {
    this.error = '';
    this.success = '';

    if (this.editando && this.transacaoForm.id) {
      this.transacaoService.atualizar(this.transacaoForm.id, this.transacaoForm).subscribe({
        next: () => {
          this.success = 'Transação atualizada com sucesso!';
          this.carregarTransacoes();
          this.cancelar();
        },
        error: (err) => {
          this.error = 'Erro ao atualizar transação';
          console.error(err);
        }
      });
    } else {
      this.transacaoService.criar(this.transacaoForm).subscribe({
        next: () => {
          this.success = 'Transação criada com sucesso!';
          this.carregarTransacoes();
          this.cancelar();
        },
        error: (err) => {
          this.error = 'Erro ao criar transação';
          console.error(err);
        }
      });
    }
  }

  editar(transacao: Transacao): void {
    this.transacaoForm = { ...transacao };
    this.editando = true;
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  deletar(id: number): void {
    if (confirm('Tem certeza que deseja deletar esta transação?')) {
      this.transacaoService.deletar(id).subscribe({
        next: () => {
          this.success = 'Transação deletada com sucesso!';
          this.carregarTransacoes();
        },
        error: (err) => {
          this.error = 'Erro ao deletar transação';
          console.error(err);
        }
      });
    }
  }

  cancelar(): void {
    this.transacaoForm = this.novaTransacao();
    this.editando = false;
    this.error = '';
  }

  formatarMoeda(valor: number): string {
    return new Intl.NumberFormat('pt-BR', {
      style: 'currency',
      currency: 'BRL'
    }).format(valor);
  }

  formatarData(data: string): string {
    return new Date(data + 'T00:00:00').toLocaleDateString('pt-BR');
  }

  getTotalReceitas(): number {
    return this.transacoes
      .filter(t => t.tipo === TipoTransacao.RECEITA)
      .reduce((sum, t) => sum + t.valor, 0);
  }

  getTotalDespesas(): number {
    return this.transacoes
      .filter(t => t.tipo === TipoTransacao.DESPESA)
      .reduce((sum, t) => sum + t.valor, 0);
  }

  getSaldo(): number {
    return this.getTotalReceitas() - this.getTotalDespesas();
  }
}
