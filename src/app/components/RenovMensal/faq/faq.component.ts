import { Component, inject } from '@angular/core';
import { PoPageModule, PoAccordionModule } from "@po-ui/ng-components";
import { TotvsService } from '../../../services/totvs-service.service';

@Component({
  selector: 'app-faq',
  imports: [PoPageModule, PoAccordionModule],
  templateUrl: './faq.component.html',
  styleUrl: './faq.component.css'
})
export class FaqComponent {
  private srvTotvs = inject(TotvsService)

  ngOnInit(): void {

    //--- Informacoes iniciais tela
    this.srvTotvs.EmitirParametros({tituloTela: 'Auto Atendimento > Renovação Mensal > FAQ.', abrirMenu: false})
  }
}
