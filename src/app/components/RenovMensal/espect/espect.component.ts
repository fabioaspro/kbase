import { ChangeDetectorRef, Component, ElementRef, OnInit, ViewChild, inject, signal } from '@angular/core';
import { PoMenuItem, PoModalAction, PoModalComponent, PoPageAction, PoRadioGroupOption, PoStepperComponent, PoTableAction, PoTableColumn, PoTableComponent, PoNotificationService, PoDialogService, PoNotification, PoButtonComponent, PoLoadingModule, PoStepperModule, PoWidgetModule, PoDividerModule, PoFieldModule, PoIconModule, PoTableModule, PoButtonModule, PoTooltipModule, PoRadioGroupModule, PoModalModule, PoModule, PoBreadcrumbModule } from '@po-ui/ng-components';
import { TotvsService } from '../../../services/totvs-service.service';
import { catchError, delay, elementAt, from, interval, Subscription } from 'rxjs';
import { FormsModule } from '@angular/forms';
import { ExcelService } from '../../../services/excel-service.service';
import { Usuario } from '../../../interfaces/usuario';
import { TotvsService46 } from '../../../services/totvs-service-46.service';
//import { BtnDownloadComponent } from '../btn-download/btn-download.component';
import { NgClass, NgIf } from '@angular/common';
import { environment } from '../../../environments/environment.prod';
import { RouterLink } from '@angular/router';
//import { RpwComponent } from '../rpw/rpw.component';

@Component({
  selector: 'app-renovmensal-espec',
  imports: [
    PoLoadingModule,
    PoStepperModule,
    PoWidgetModule,
    PoDividerModule,
    PoFieldModule,
    FormsModule,
    PoIconModule,
    PoTableModule,
    PoButtonModule,
    PoTooltipModule,
    PoRadioGroupModule,
    PoModalModule,
    PoBreadcrumbModule
],
  templateUrl: './espect.component.html',
  styleUrl: './espect.component.css',
  standalone: true
})
export class EspectComponent {
  private srvTotvs = inject(TotvsService)

  ngOnInit(): void {

    
    //--- Informacoes iniciais tela
    this.srvTotvs.EmitirParametros({tituloTela: 'Auto Atendimento > Renovação Mensal > Especificação Técnica', abrirMenu: false})
  }
}
