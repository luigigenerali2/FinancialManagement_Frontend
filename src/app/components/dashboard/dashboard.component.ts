import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ResumoService } from '../../services/resumo.service';
import { ResumoFinanceiro } from '../../models/resumo-financeiro.model';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.scss']
})
export class DashboardComponent implements OnInit {
  resumo?: ResumoFinanceiro;
  loading = false;
  error = '';

  constructor(private resumoService: ResumoService) {}

  ngOnInit(): void {
    this.carregarResumo();
  }

  carregarResumo(): void {
    this.loading = true;
    this.error = '';
    
    this.resumoService.obterResumo().subscribe({
      next: (resumo) => {
        this.resumo = resumo;
        this.loading = false;
        console.log('✅ Resumo carregado:', resumo);
      },
      error: (err) => {
        this.loading = false;
        console.error('❌ Erro ao carregar resumo:', err);
        
        if (err.status === 0) {
          this.error = 'Não foi possível conectar ao servidor. Verifique se o backend está rodando.';
        } else {
          this.error = `Erro ao carregar resumo financeiro: ${err.error?.message || err.message}`;
        }
      }
    });
  }

  formatarMoeda(valor: number): string {
    return new Intl.NumberFormat('pt-BR', {
      style: 'currency',
      currency: 'BRL'
    }).format(valor);
  }

  getPercentualGasto(): number {
    if (!this.resumo || this.resumo.rendaMensal === 0) return 0;
    return (this.resumo.totalDespesas / this.resumo.rendaMensal) * 100;
  }
}
