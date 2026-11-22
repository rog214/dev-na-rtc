import { Component, inject, signal } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { ServicoTema } from '../../shared/services/servico-tema';

@Component({
  selector: 'app-header',
  imports: [RouterLink, RouterLinkActive],
  templateUrl: './header.component.html'
})
export class HeaderComponent {
  private readonly servicoTema = inject(ServicoTema);
  public readonly modoEscuroAtivo = this.servicoTema.temaEscuroAtivo;
  public readonly menuMobileAberto = signal(false);

  itensMenu = [
    { titulo: 'Introdução',             rota: 'home' },
    { titulo: 'Cadastros',              rota: 'impacto-cadastros' },
    { titulo: 'Cálculos',               rota: 'calculos' },
    { titulo: 'Leiautes DF-e',          rota: 'leiaute-dfes' },
    { titulo: 'Split Payment',       rota: 'split-payment' },
    { titulo: 'Apuração Assistida',  rota: 'apuracao-performance' },
    { titulo: 'Leis Complementares', rota: 'leis-complementares' }
  ];

  alternarModoEscuro(): void {
    this.servicoTema.alternarTema();
  }

  alternarMenuMobile(): void {
    this.menuMobileAberto.update((v) => !v);
  }

  fecharMenuMobile(): void {
    this.menuMobileAberto.set(false);
  }
}
