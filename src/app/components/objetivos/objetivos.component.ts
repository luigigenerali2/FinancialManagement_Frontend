import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ObjetivoService } from '../../services/objetivo.service';
import { Objetivo, ProjecaoObjetivo } from '../../models/objetivo.model';

@Component({
  selector: 'app-objetivos',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './objetivos.component.html',
  styleUrls: ['./objetivos.component.scss']
})
export class ObjetivosComponent implements OnInit {
  objetivos: Objetivo[] = [];
  objetivoForm: Objetivo = this.novoObjetivo();
  editando = false;
  loading = false;
  error = '';
  success = '';
  apenasAtivos = true;
  projecoes: Map<number, ProjecaoObjetivo> = new Map();
  adicionarValorForm: { objetivoId: number; valor: number } = { objetivoId: 0, valor: 0 };

  constructor(private objetivoService: ObjetivoService) {}

  ngOnInit(): void {
    this.carregarObjetivos();
  }

  novoObjetivo(): Objetivo {
    return {
      descricao: '',
      valorTotal: 0,
      mesesParaAtingir: 12,
      ativo: true
    };
  }

  carregarObjetivos(): void {
    this.loading = true;
    this.objetivoService.listarTodos(this.apenasAtivos).subscribe({
      next: (objetivos) => {
        this.objetivos = objetivos;
        this.loading = false;
        console.log('✅ Objetivos carregados:', objetivos.length);
        // Carregar projeções para cada objetivo
        objetivos.forEach(obj => {
          if (obj.id) this.carregarProjecao(obj.id);
        });
      },
      error: (err) => {
        this.error = 'Erro ao carregar objetivos';
        this.loading = false;
        console.error(err);
      }
    });
  }

  carregarProjecao(objetivoId: number): void {
    this.objetivoService.calcularProjecao(objetivoId).subscribe({
      next: (projecao) => {
        this.projecoes.set(objetivoId, projecao);
      },
      error: (err) => {
        console.error('Erro ao carregar projeção', err);
      }
    });
  }

  salvar(): void {
    this.error = '';
    this.success = '';

    if (this.editando && this.objetivoForm.id) {
      this.objetivoService.atualizar(this.objetivoForm.id, this.objetivoForm).subscribe({
        next: () => {
          this.success = 'Objetivo atualizado com sucesso!';
          this.carregarObjetivos();
          this.cancelar();
        },
        error: (err) => {
          this.error = 'Erro ao atualizar objetivo';
          console.error(err);
        }
      });
    } else {
      this.objetivoService.criar(this.objetivoForm).subscribe({
        next: () => {
          this.success = 'Objetivo criado com sucesso!';
          this.carregarObjetivos();
          this.cancelar();
        },
        error: (err) => {
          this.error = 'Erro ao criar objetivo';
          console.error(err);
        }
      });
    }
  }

  editar(objetivo: Objetivo): void {
    this.objetivoForm = { ...objetivo };
    this.editando = true;
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  deletar(id: number): void {
    if (confirm('Tem certeza que deseja deletar este objetivo?')) {
      this.objetivoService.deletar(id).subscribe({
        next: () => {
          this.success = 'Objetivo deletado com sucesso!';
          this.carregarObjetivos();
        },
        error: (err) => {
          this.error = 'Erro ao deletar objetivo';
          console.error(err);
        }
      });
    }
  }

  adicionarValor(objetivoId: number): void {
    const valor = this.adicionarValorForm.objetivoId === objetivoId ? this.adicionarValorForm.valor : 0;
    
    if (valor <= 0) {
      alert('Por favor, informe um valor válido');
      return;
    }

    this.objetivoService.adicionarValor(objetivoId, valor).subscribe({
      next: () => {
        this.success = 'Valor adicionado com sucesso!';
        this.adicionarValorForm = { objetivoId: 0, valor: 0 };
        this.carregarObjetivos();
      },
      error: (err) => {
        this.error = 'Erro ao adicionar valor';
        console.error(err);
      }
    });
  }

  cancelar(): void {
    this.objetivoForm = this.novoObjetivo();
    this.editando = false;
    this.error = '';
  }

  onApenasAtivosChange(): void {
    this.carregarObjetivos();
  }

  formatarMoeda(valor: number): string {
    return new Intl.NumberFormat('pt-BR', {
      style: 'currency',
      currency: 'BRL'
    }).format(valor);
  }

  formatarData(data: string | undefined): string {
    if (!data) return '-';
    try {
      // Adiciona 'T00:00:00' para evitar problemas com timezone
      const dateObj = new Date(data + 'T00:00:00');
      return dateObj.toLocaleDateString('pt-BR');
    } catch {
      return '-';
    }
  }

  getPercentualAtingido(objetivo: Objetivo): number {
    if (!objetivo.valorTotal || objetivo.valorTotal === 0) return 0;
    return ((objetivo.valorEconomizado || 0) / objetivo.valorTotal) * 100;
  }

  getProjecao(objetivoId: number): ProjecaoObjetivo | undefined {
    return this.projecoes.get(objetivoId);
  }
}
