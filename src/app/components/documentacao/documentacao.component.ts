import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { PoBreadcrumb, PoIconModule, PoPageModule } from "@po-ui/ng-components";

@Component({
  selector: 'app-documentacao',
  templateUrl: './documentacao.component.html',
  styleUrls: ['./documentacao.component.css'],
  imports: [PoIconModule, PoPageModule]
})
export class DocumentacaoComponent {

  constructor(private router: Router) {}

  navigate(route: string) {
    this.router.navigate([`/${route}`]);
  }
  
  breadcrumb: PoBreadcrumb = {
    items: [
      { label: 'KB Dashboard', link: '/home' },
      { label: 'Documentação'}
     ]
  }

}