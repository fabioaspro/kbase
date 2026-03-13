import { ChangeDetectorRef, Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { PoModule, PoMenuItem, PoPageModule, PoFieldModule, PoIconModule } from '@po-ui/ng-components';
import { Router, RouterOutlet } from '@angular/router';
import { TotvsService } from './services/totvs-service.service';
import { TotvsService46 } from './services/totvs-service-46.service';
import { Subscription } from 'rxjs';

import { Routes } from "@angular/router";

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css'],
  imports: [PoPageModule, PoModule, PoFieldModule, FormsModule, PoIconModule, RouterOutlet]
})
export class AppComponent {
  searchText = '';
  
  constructor(private router: Router) {}

  private srvTotvs = inject(TotvsService)
  private srvTotvs46 = inject(TotvsService46)
  private cdRef = inject(ChangeDetectorRef)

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


  menus: Array<PoMenuItem> = [
    { label: 'KB Dashboard', link: '/' },
    //{ label: 'Auto Atendimento', link: '/auto' },
    //{ label: 'Pedidos', link: '/pedidos' },
    //{ label: 'Reparos', link: '/RenovMensalEscopo' }
  ];

  toolbarActions = [
    { label: 'Menu', action: () => console.log('Menu clicked') }
  ];

  navigate(route: string) {
    this.router.navigate([`/$(route)`])
  }

  ngOnInit(): void {
    this.estabInfo = ''
    /*
    this.sub = this.srvTotvs.LerParametros().subscribe({
      next: (response: any) => {
        this.estabInfo        = response.estabInfo ?? this.estabInfo;
        this.tecnicoInfo      = response.tecInfo ?? this.tecnicoInfo;
        this.processoInfo     = response.processoInfo ?? this.processoInfo;
        this.processoSituacao = response.processoSituacao ?? this.processoSituacao;
        this.tituloTela       = response.tituloTela ?? this.tituloTela;
        this.dashboard        = response.dashboard ?? this.dashboard;
        this.abrirMenu        = response.abrirMenu ?? true;

        //if (this.abrirMenu) this.menuLateral?.expand();
        //else this.menuLateral?.collapse();

        this.cdRef.detectChanges();
      },
    })*/
  }


}