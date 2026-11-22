import { Component, signal } from '@angular/core';
import { RouterLink } from '@angular/router';

export interface EtapaCiclo {
  numero: string;
  titulo: string;
  resumo: string;
}

export interface TipoDivergencia {
  cenario: string;
  causaComum: string;
  acaoSistema: string;
}

@Component({
  selector: 'app-apuracao-performance',
  imports: [RouterLink],
  templateUrl: './apuracao-performance.html'
})
export class ApuracaoPerformanceComponent {
  readonly abaPadrao = signal<'webhook' | 'conciliacao'>('webhook');

  readonly etapasCiclo: EtapaCiclo[] = [
    {
      numero: '01',
      titulo: 'Emissão do DF-e',
      resumo: 'NF-e, NFS-e ou CT-e é emitido com IBS e CBS calculados por fora e código IBGE de destino.'
    },
    {
      numero: '02',
      titulo: 'Pagamento & Split',
      resumo: 'A liquidação financeira (via Split Payment ou recolhimento direto) comprova a extinção do tributo.'
    },
    {
      numero: '03',
      titulo: 'Apuração Assistida',
      resumo: 'Receita Federal (CBS) e Comitê Gestor (IBS) consolidam débitos e créditos automaticamente.'
    },
    {
      numero: '04',
      titulo: 'Conciliação no ERP',
      resumo: 'O sistema cruza a posição oficial com a escrituração interna, trata divergências e fecha o mês.'
    }
  ];

  readonly divergencias: TipoDivergencia[] = [
    {
      cenario: 'Documento existe no governo, mas não no ERP',
      causaComum: 'Nota emitida contra o CNPJ sem entrada registrada ou falha de importação de XML.',
      acaoSistema: 'Sinalizar pendência de escrituração e oferecer manifesto/importação do DF-e.'
    },
    {
      cenario: 'Crédito bloqueado ou pendente',
      causaComum: 'Fornecedor emitiu a nota, mas o tributo ainda não foi efetivamente pago (extinção).',
      acaoSistema: 'Manter crédito como "a apropriar" até a confirmação financeira/Split Payment.'
    },
    {
      cenario: 'Valor divergente entre ERP e Apuração',
      causaComum: 'Diferença de arredondamento, alíquota desatualizada ou evento de devolução/cancelamento.',
      acaoSistema: 'Exibir diff por item/documento e permitir ajuste ou contestação fundamentada.'
    },
    {
      cenario: 'Evento recebido fora de ordem ou duplicado',
      causaComum: 'Retentativas de webhook ou processamento concorrente em rotinas agendadas.',
      acaoSistema: 'Garantir idempotência por chave do documento + versão do evento e lock lógico.'
    }
  ];

  readonly checklistDevs = [
    {
      area: 'Cadastros',
      item: 'Validar CEP, código IBGE de destino, NCM/NBS e classificação tributária (cClassTrib) na entrada.'
    },
    {
      area: 'Cálculo',
      item: 'Separar motor de cálculo "por fora" e suportar convivência híbrida (ICMS/PIS/COFINS + IBS/CBS) até 2032.'
    },
    {
      area: 'Financeiro',
      item: 'Vincular liquidação de boletos/Pix/cartões ao direito de crédito (não-cumulatividade condicionada ao pagamento).'
    },
    {
      area: 'Integrações',
      item: 'Implementar OAuth 2.0, retries com backoff, webhooks idempotentes e armazenamento de evidências com hash SHA-256.'
    },
    {
      area: 'Escala',
      item: 'Processar fechamentos em background (filas/jobs), usar operações em lote e leitura em streaming para grandes volumes.'
    }
  ];

  selecionarAba(aba: 'webhook' | 'conciliacao'): void {
    this.abaPadrao.set(aba);
  }
}
