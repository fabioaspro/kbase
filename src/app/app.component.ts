import { AfterViewInit, ChangeDetectorRef, Component, inject, OnInit, ViewChild } from '@angular/core';

import { PoMenuComponent, poThemeDefault, PoMenuItem, PoMenuModule, PoToolbarModule, PoPageModule, PoTagModule, PoButtonComponent, PoButtonModule, PoThemeService, PoThemeTypeEnum, PoThemeA11yEnum,} from '@po-ui/ng-components';
import { Subscription } from 'rxjs';
import { TotvsService } from './services/totvs-service.service';
import { RouterOutlet } from '@angular/router';
import { NgIf } from '@angular/common';
//import { PoButtonBaseComponent } from '@po-ui/ng-components/lib/components/po-button/po-button-base.component';
import { TotvsService46 } from './services/totvs-service-46.service';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css'],
  standalone: true,
  imports: [PoMenuModule, PoToolbarModule, PoPageModule, RouterOutlet, PoTagModule, PoButtonModule],
})
export class AppComponent implements OnInit{
  private srvTotvs = inject(TotvsService);
  private srvTotvs46 = inject(TotvsService46);
  private cdRef = inject(ChangeDetectorRef);

  constructor(private themeService: PoThemeService){

    this.themeService.setTheme(poThemeDefault, PoThemeTypeEnum.light, PoThemeA11yEnum.AA )
    this.themeService.setA11yDefaultSizeSmall(true)
  }
  
  @ViewChild('menuLateral', { static: true }) menuLateral:
    | PoMenuComponent
    | undefined;

  //--------- Opcoes de Menu
  readonly menus: Array<PoMenuItem> = [
    {
      label: 'KB DashBoard',
      icon: 'bi bi-house',
      link: '/home',
      shortLabel: 'Home'
    },
    {
      label: 'Auto Atendimento',
      icon: 'bi bi-calculator',
      link: '/',
      shortLabel: 'Auto Atendimento',
      subItems: [
        {
          label: "Auto-Atendimento",
          subItems: [
            { label: 'Escopo' ,       link: '/AutoAtendimentoEscopo' },
            { label: 'Manual de Uso', link: '/AutoAtendimentoManual' },
            { label: 'RelNotes',      link: '/AutoAtendimentoRelNotes' },
            { label: 'Espec.Técnica', link: '/AutoAtendimentoEspec' }
          ]         
        },
        { label: 'Renovação Mensal', 
          subItems: [
            { label: 'Escopo' ,       link: '/RenovMensalEscopo' },
            { label: 'Espec.Técnica', link: '/RenovMensalEspec' },
            { label: 'RelNotes',      link: '/RenovMensalRelNotes' },
            { label: 'Manual de Uso', link: '/RenovMensalManual' },
            { label: 'FAQ.',          link: '/RenovMensalFaq' }
          ] 
         },
        { label: 'Empréstimo de Peças', 
          subItems: [
            { label: 'Escopo' ,       link: '/EmprestimoEscopo' },
            { label: 'Manual de Uso', link: '/EmprestimoManual' },
            { label: 'RelNotes',      link: '/EmprestimoRelNotes' },
            { label: 'Espec.Técnica', link: '/EmprestimoEspec' }
          ] 
         },
        {
          label: "Integração TOTVS x ORACLE",
          subItems: [
            { label: 'Monitor de Integração' , link: 'http://trabalho.gov.br/' }
          ]          
        },
        
      ]
    },
    {
      label: 'Cadastros Gerais',
      icon: 'bi bi-pencil-square',
      link: '/',
      shortLabel: 'Reparos',
      subItems: [
        { label: 'Importação de Dados dos Itens',
          subItems: [
            { label: 'Escopo' ,       link: '/EmprestimoEscopo' },
            { label: 'Manual de Uso', link: '/EmprestimoManual' },
            { label: 'RelNotes',      link: '/EmprestimoRelNotes' },
            { label: 'Espec.Técnica', link: '/EmprestimoEspec' }
          ]
         }
      ]
    },
    {
      label: 'Pedidos',
      icon: 'bi bi-clipboard-check',
      shortLabel: 'Benefits',
      subItems: [
        {
          label: 'Banco de Pedidos',
          subItems: [
            { label: 'Escopo' ,       link: '/EmprestimoEscopo' },
            { label: 'Manual de Uso', link: '/EmprestimoManual' },
            { label: 'RelNotes',      link: '/EmprestimoRelNotes' },
            { label: 'Espec.Técnica', link: '/EmprestimoEspec' }
          ]
        },
        //{ label: 'Fretes', /*action: this.printMenuAction.bind(this),*/ badge: { value: 12 } }
      ]
    },
    {
      label: 'Reparos',
      icon: 'bi bi-tools',
      link: '/',
      shortLabel: 'Reparos',
      subItems: [
        { label: 'Banco de Reparos',     
          subItems: [
            { label: 'Escopo' ,       link: '/EmprestimoEscopo' },
            { label: 'Manual de Uso', link: '/EmprestimoManual' },
            { label: 'RelNotes',      link: '/EmprestimoRelNotes' },
            { label: 'Espec.Técnica', link: '/EmprestimoEspec' }
          ]
         },
        { label: 'Envio de Reparos',  
          subItems: [
            { label: 'Escopo' ,       link: '/EmprestimoEscopo' },
            { label: 'Manual de Uso', link: '/EmprestimoManual' },
            { label: 'RelNotes',      link: '/EmprestimoRelNotes' },
            { label: 'Espec.Técnica', link: '/EmprestimoEspec' }
          ]
         }
      ]
    }
    /*,

    {
      label: 'Informe Ordem de Serviço',
      icon: 'bi bi-clipboard-data',
      link: '/informe2',
      shortLabel: 'Informe2',
    },
    {
      label: 'Cálculo Auto Atendimento',
      icon: 'bi bi-calculator',
      link: '/calculo',
      shortLabel: 'Cálculo',
    },
    {
      label: 'Monitor Processos',
      icon: 'bi bi-display',
      link: '/monitor',
      shortLabel: 'Monitor Processos',
    },
    {
      label: 'Danfe (FT0518)',
      icon: 'bi bi-printer',
      shortLabel: 'FT0518',
      action: () => this.AbrirProgramaTotvs('ftp/ft0518.w'),
    },
    {
      label: 'Consulta Nota (FT0904)',
      icon: 'bi bi-file-earmark-text',
      shortLabel: 'FT0904',
      action: () => this.AbrirProgramaTotvs('ftp/ft0904.w'),
    },

    {
      label: 'Itens x Localiza (ESAA002)',
      icon: 'bi bi-printer',
      shortLabel: 'ESAA002',
      action: () => this.AbrirProgramaTotvs('esp/esaa002.w'),
    },
    {
      label: 'Reimpressão Reparos (ESAA059)',
      icon: 'bi bi-upc-scan',
      shortLabel: 'ESAA059',
      action: () => this.AbrirProgramaTotvs('esp/esaa059.w'),
    },
    */
    /* 
    {
      label: 'Emprestimos',
      icon: 'bi bi-upc-scan',
      shortLabel: 'Emprestimos',
      action: () => this.AbrirProgramaTotvs('totvs-menu/program-html/htmla41'),
    },
    
   
    {
      label: 'Refactory Calculo',
      icon: 'bi bi-file-earmark-text',
      link: '/calculo-step',
      shortLabel: 'Calculo Step',
    },
    {
      label: 'Seletor',
      icon: 'bi bi-file-earmark-text',
      link: '/seletor',
      shortLabel: 'Calculo Step',
    }, */
  ];

  //------ Label de menu principal
  tecnicoInfo!: string;
  estabInfo!: string;
  processoInfo!: string;
  processoSituacao!: string;
  tituloTela!: string;
  dashboard: boolean = false;
  abrirMenu: boolean = false;
  abrirSeletor: boolean = false;
  teste: number = 8;

  private sub!: Subscription;

  AbrirProgramaTotvs(programa: string) {
    let params: any = { program: programa, params: '' };
    this.srvTotvs.AbrirProgramaTotvs(params).subscribe({
      next: (response: any) => {},
      error: (e) => {},
    });
  }

  DesbloquearProcesso(){
   let params:any={codEstabel: this.estabInfo.split(' ')[0], nrProcess: this.processoInfo}
   this.srvTotvs46.DestravarProcesso(params).subscribe({
    next: (response: any) => {}})
    
   this.srvTotvs46.Deslogar()
  }

  ngOnInit(): void {
    this.estabInfo = '';
    this.sub = this.srvTotvs.LerParametros().subscribe({
      next: (response: any) => {
        this.estabInfo = response.estabInfo ?? this.estabInfo;
        this.tecnicoInfo = response.tecInfo ?? this.tecnicoInfo;
        this.processoInfo = response.processoInfo ?? this.processoInfo;
        this.processoSituacao = response.processoSituacao ?? this.processoSituacao;
        this.tituloTela = response.tituloTela ?? this.tituloTela;
        this.dashboard = response.dashboard ?? this.dashboard;
        this.abrirMenu = response.abrirMenu ?? true;

        //if (this.abrirMenu) this.menuLateral?.expand();
        //else this.menuLateral?.collapse();

        this.cdRef.detectChanges();
      },
    });
  }

  ngOnDestroy(): void {
    this.sub.unsubscribe();
  }

  ngAfterContentChecked(): void {
    this.cdRef.detectChanges();
  }
}
