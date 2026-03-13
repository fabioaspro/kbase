import { ChangeDetectorRef, Component, ElementRef, OnInit, ViewChild, inject, signal, NgModule, viewChild } from '@angular/core';
import { PoMenuItem, PoModalAction, PoModalComponent, PoPageAction, PoRadioGroupOption, PoStepperComponent, PoTableAction, PoTableColumn, PoTableComponent, PoNotificationService, PoDialogService, PoNotification, PoButtonComponent, PoLoadingModule, PoStepperModule, PoWidgetModule, PoDividerModule, PoFieldModule, PoIconModule, PoTableModule, PoButtonModule, PoTooltipModule, PoRadioGroupModule, PoModalModule, PoModule, PoPageModule } from '@po-ui/ng-components';
import { TotvsService } from '../../services/totvs-service.service';
import { catchError, delay, elementAt, interval, Subscription } from 'rxjs';
import { FormsModule } from '@angular/forms';
import { ExcelService } from '../../services/excel-service.service';
import { Usuario } from '../../interfaces/usuario';
import { TotvsService46 } from '../../services/totvs-service-46.service';
//import { BtnDownloadComponent } from '../btn-download/btn-download.component';
import { NgClass, NgIf } from '@angular/common';
import { environment } from '../../environments/environment.prod';
import { Router, RouterLink } from '@angular/router';
import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';
//import { RpwComponent } from '../rpw/rpw.component';

@Component({
    selector: 'app-home',
    templateUrl: './home.component.html',
    styleUrls: ['./home.component.css'],
    standalone: true,
    imports: [
    PoLoadingModule,
    PoModule,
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
    PoPageModule

]
})
export class HomeComponent {

  //----- Loadings
  loadTela:boolean=false
  loadLogin:boolean=false
  loadExcel:boolean=false
  labelLoadTela:string = ''
  loadTecnico: string = ''
  labelContadores:string[]=['0','0','0','0','0', '0', '0', '0']
  searchText!: string

  versao!:string
  alturaStepper:number=window.innerHeight - 250
  listaEstabelecimentos!: any[]
  listaTecnicos!: any[]

  @ViewChild('detailsModal', { static: true }) detailsModal: PoModalComponent | undefined;
  @ViewChild('pdfModal', { static: true }) pdfModal: PoModalComponent | undefined;

  pdfUrl: SafeResourceUrl | undefined

  private srvTotvs = inject(TotvsService)
  private srvTotvs46 = inject(TotvsService46)
  private srvExcel = inject(ExcelService)
  private srvNotification = inject (PoNotificationService)
  private srvDialog = inject(PoDialogService)
  //private cdRef = inject(ChangeDetectorRef) 
  //------ Login
  codUsuario:string=''
  senha:string=''
  codUsuario_login:string=''
  senha_login:string=''
  usuarioLogado: boolean=false;
  usuarioTecnico: any;

  //Buttons
  lBtnAprovar:boolean=false
  lBtnAprovarSemE:boolean=false
  lHideSearch:boolean=false

  //------ Informacoes Dialog Grids (Resumo)
  colunasDetalhe: Array<PoTableColumn> = []
  tituloDetalhe!: string
  itemsDetalhe!: any[]
  itemsResumo!: any[]
  qtde=0
  //--------- Variaveis Combobox
  codEstabelecimento: string=''
  codEstabelecimento_login: string=''
  codTecnico: string=''
  codTransEnt: string = ''
  codTransSai: string = ''
  codEntrega: string = ''
  serieSaida: any='131'
  serieEntra: any='12'
  placeHolderEstabelecimento!: string
  paramsEstab: any=[]

  

  private sub!: Subscription;
  
  //constructor(private router: Router) {}
  //constructor(private sanitizer:DomSanitizer) {}

  constructor(
    private router: Router,
    private sanitizer:DomSanitizer
  ){}
    

  //--------- Opcoes Page Dinamic (ExtraKit - Resumo)
  opcoesGridPagto: Array<any> = [
    {label: '', icon: 'bi bi-trash', action: this.onDeletarRegistroPagto.bind(this)}
  ]

  public onDeletarRegistroPagto(obj:any){}

  

  openPDF(){
    const fileUrl = 'assets/docs/DNBR030RenovMensal.pdf'
    this.pdfUrl = this.sanitizer.bypassSecurityTrustResourceUrl(fileUrl);
    this.pdfModal?.open();
  }

  ngOnInit(): void {
    //versao
    this.versao = environment.versao
    
    //--- Login Unico
    this.srvTotvs.ObterUsuario().subscribe({
      next:(response:Usuario)=>{
        console.log("usuario:", response)
        if (response === undefined){
          this.srvTotvs.EmitirParametros({estabInfo:''})
        }
        else{
          this.codEstabelecimento = response.codEstabelecimento
          this.codUsuario = response.codUsuario
          //this.processoInfo  = response.nrProcesso
          
      }}})

    //--- Informacoes iniciais tela
    this.srvTotvs.EmitirParametros({tituloTela: 'DN - BASE DE CONHECIMENTO', abrirMenu: false})
    //--- Carregar combo de estabelecimentos
    this.placeHolderEstabelecimento = 'Aguarde, carregando lista...'
    this.srvTotvs.ObterEstabelecimentos().subscribe({
      next: (response: any) => {
          this.listaEstabelecimentos = (response as any[]).sort(this.ordenarCampos(['label']))
          this.placeHolderEstabelecimento = 'Selecione um estabelecimento'
          this.loadTecnico = 'Selecione um estabelecimento primeiro' 
      },
      error: (e) => {console.log('fas:',e)
        return}
    })
  }

  navigate(route: string) {
    this.router.navigate([`/${route}`]);
  }

  onEliminarTodosPagamentos(){}
  onExportarExcel(){}


 onOpenModal(type: any){
  switch (type) {
      case 'VisaoGeral':
          
          //let visaoResumo = this.itemsResumo.filter(o => !o.soEntrada)
          /*
          let extraKit = this.gridExtraKit?.getUnselectedRows().map(item=> (
            {itCodigo:item.itCodigo, 
            itPrincipal:item.itCodigo,
            tipo: item.tipo, 
            descItem:item.descItem, 
            qtPagar:0, 
            qtRenovar:0, 
            qtRuim:item.qtRuim,
            qtSaldo:item.qtSaldo,
            qtExtrakit:item.qtSaldo, 
            notaAnt:item.nroDocto}))
          */
          //this.itemsDetalhe = [...visaoResumo, ...extraKit!].filter(o => !o.soEntrada).sort(this.ordenarCampos(['-qtSaldo','itCodigo']))
          //this.qtde = 0; this.itemsDetalhe.forEach(x=> {this.qtde += x.qtPagar + x.qtRenovar + x.qtExtrakit})
          this.tituloDetalhe = `Visão Geral: ${this.qtde} registros`
          this.colunasDetalhe = this.srvTotvs.obterColunasTodos()
          //this.mostrarDetalhe = true
          //this.opcoesGridPagto = []
          this.limparFiltro()

          this.detailsModal?.open();
        break;

        /*
        case 'Pagamentos':
          this.itemsDetalhe = this.itemsResumo.filter(o => o.qtPagar > 0 && !o.soEntrada).sort(this.ordenarCampos(['-qtSaldo','itCodigo']))
          this.qtde = 0; this.itemsDetalhe.forEach(x=> {this.qtde += x.qtPagar})
          this.tituloDetalhe = `Pagamentos: ${this.qtde} registros`
          this.colunasDetalhe = this.srvTotvs.obterColunasPagar()
          //this.mostrarDetalhe = true
          this.opcoesGridPagto = [{label: '', icon: 'po-icon po-icon po-icon-delete', action: this.onDeletarRegistroPagto.bind(this)} ]
          this.limparFiltro()
          this.detailsModal?.open();
        break;

        case 'Renovacao':
          this.itemsDetalhe = this.itemsResumo.filter(o => o.qtRenovar > 0).sort(this.ordenarCampos(['-qtSaldo','itCodigo']))
          this.qtde = 0; this.itemsDetalhe.forEach(x=> {this.qtde += x.qtRenovar})
          this.tituloDetalhe = `Renovações: ${this.qtde} registros`
          this.colunasDetalhe = this.srvTotvs.obterColunasRenovar();
          //this.mostrarDetalhe=true
          this.limparFiltro()
          this.detailsModal?.open();
          this.opcoesGridPagto = []
        break;

        case 'SomenteEntrada':
          this.itemsDetalhe = this.itemsResumo.filter(o => o.soEntrada).sort(this.ordenarCampos(['-qtSaldo','itCodigo']))
          this.qtde = 0; this.itemsDetalhe.forEach(x=> {this.qtde += x.qtPagar + x.qtRuim})
          this.tituloDetalhe = `Somente Entrada: ${this.qtde} registros`
          this.colunasDetalhe = this.srvTotvs.obterColunasSomenteEntrada();
          //this.mostrarDetalhe=true
          this.limparFiltro()
          this.detailsModal?.open();
          this.opcoesGridPagto = []

          this.itemsResumo.sort(this.srvTotvs.ordenarCampos(['-qtSaldo','itCodigo']))
        break;

        case 'ExtraKit':
          this.itemsDetalhe = this.itemsResumo.filter(o => o.qtExtrakit > 0).sort(this.ordenarCampos(['-qtSaldo','itCodigo']))
          this.qtde = 0; this.itemsDetalhe.forEach(x=> {this.qtde += x.qtExtrakit})
          this.tituloDetalhe = `ExtraKit: ${this.qtde} registros`
          this.colunasDetalhe = this.srvTotvs.obterColunasExtrakit();
          //this.mostrarDetalhe=true
          this.limparFiltro()
          this.detailsModal?.open();
          this.opcoesGridPagto = []
        break;

        case 'SemSaldo':
          this.itemsDetalhe = this.listaSemSaldo.sort(this.ordenarCampos(['-qtSaldo','itCodigo']))
          this.qtde = 0; this.itemsDetalhe.forEach(x => {this.qtde += x.qtPagar})
          this.tituloDetalhe = `Sem Saldo: ${this.qtde} registros`
          this.colunasDetalhe = this.srvTotvs.obterColunasSemSaldo()
          //this.mostrarDetalhe=true
          this.limparFiltro()
          this.detailsModal?.open();
          this.opcoesGridPagto = []
        break;
        */

    }
 }
  //Variavel ROWID Global
  //def new global shared var gr-ped-venda  as rowid
  //gr-ped-venda = 0x000000003f0f2186
  //run pdp/pd1001.r.
  onChamarPD1001() {
    let params={RowId: "0x000000003f0f2186"}
    this.srvTotvs.AbrirProgramaTotvs(params).subscribe({
      next: (response: any) => {
        //console.log(response)
        
      }})
  
  }

  onObterVariaveisGlobais() {
    
    this.srvTotvs.ObterVariaveisGlobais().subscribe({
      next: (response: any) => {
        //console.log(response)
        //alert(response.UsuarioLogado)
      }})
    
  }

   //------------------------------------------------------------ Change Estabelecimentos - Popular técnicos
  public onEstabChange(obj: string) {
    if (obj === undefined) return

    //Popular o Combo do Emitente
    this.listaTecnicos = []
    //this.listaExtraKit = []
    this.codTecnico= ''
    this.listaTecnicos.length = 0;
    this.loadTecnico = `Populando técnicos do estab ${obj} ...`


    this.srvTotvs
      .ObterEmitentesDoEstabelecimento(obj)
      .subscribe({
        next: (response:any) => {
            delay(200)
           
            this.listaTecnicos = response
            this.loadTecnico = 'Selecione o técnico'
        },
       // error: (e) => this.srvNotification.error("Ocorreu um erro na requisição " ),
      });

     
  }

  //------------------------------------------------------------- Change Tecnicos - Popular Endereco Entrega
  public onTecnicoChange(obj:string){
    if (obj === undefined) return
    

    //Parametros estabelecimento e tecnico
    let params: any = { codEstabel: this.codEstabelecimento, codTecnico: this.codTecnico }
    //Popular combos entrega
    this.srvTotvs
      .ObterEntrega(params).subscribe({
        next:(response:any)=>{

          //this.listaExtraKit = []
          //this.processoInfo = response.nrProcesso
          //this.srvTotvs.EmitirParametros({processoInfo: this.processoInfo})
          //this.listaEntrega = (response.listaEntrega as any[]).sort(this.ordenarCampos(['label']))
          this.codEntrega = ''
          this.labelContadores[0] = "9"
          this.labelContadores[1] = "1"
          this.labelContadores[2] = "2"
          this.labelContadores[3] = "3"
          this.labelContadores[4] = "4"
          this.labelContadores[5] = "5"
          this.labelContadores[6] = "6"
          this.labelContadores[7] = "7"

          //Setar Valores Padrao
          this.srvTotvs
          .ObterParamsDoEstabelecimento(this.codEstabelecimento).subscribe({
            next: (response:any) => {
              if (response !== null){
                this.codEntrega = response.items[0].codEntrega
              }
            },
          })

        },
        //error: (e) => this.srvNotification.error("Ocorreu um erro na requisição " ),
    })
    
  }

  //------ funcao para ordenar
  //Utilize o - (menos) para indicar ordenacao descendente
  ordenarCampos = (fields: any[]) => (a: { [x: string]: number; }, b: { [x: string]: number; }) => fields.map(o => {
    let dir = 1;
    if (o[0] === '-') { dir = -1; o=o.substring(1); }
    return a[o] > b[o] ? dir : a[o] < b[o] ? -(dir) : 0;
    }).reduce((p, n) => p ? p : n, 0);

  //limpar filtro
  limparFiltro(){
    setTimeout(() => {
      let filtro = (document.querySelector('.po-search-input') as HTMLInputElement)
      if(filtro !== null && filtro !== undefined)
          filtro.value = ''
      
    }, 500);

  }  

}
