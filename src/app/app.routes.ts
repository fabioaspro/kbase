import { Routes } from "@angular/router";

export const routes: Routes=[
    {path:'', redirectTo: '/home', pathMatch: 'full'},
    {path:'home',         loadComponent:()=> import('../app/components/home/home.component').then(c=>c.HomeComponent)},
    {path:'documentacao', loadComponent:()=> import('../app/components/documentacao/documentacao.component').then(c=>c.DocumentacaoComponent)},




    //AutoAtendimento
    {path:'AutoAtendimentoEscopo',      loadComponent:()=> import('./components/AutoAtendimento/escopo/escopo.component').then(c=>c.EscopoComponent)},
    {path:'AutoAtendimentoManual',      loadComponent:()=> import('./components/AutoAtendimento/manual/manual.component').then(c=>c.ManualComponent)},
    {path:'AutoAtendimentoRelNotes',    loadComponent:()=> import('./components/AutoAtendimento/relnotes/relnotes.component').then(c=>c.RelNotesComponent)},
    {path:'AutoAtendimentoEspec',       loadComponent:()=> import('./components/AutoAtendimento/espect/espect.component').then(c=>c.EspectComponent)},


    //Renovação Mensal
    {path:'RenovMensalEscopo',      loadComponent:()=> import('./components/RenovMensal/escopo/escopo.component').then(c=>c.EscopoComponent)},
    {path:'RenovMensalManual',      loadComponent:()=> import('./components/RenovMensal/manual/manual.component').then(c=>c.ManualComponent)},
    {path:'RenovMensalRelNotes',    loadComponent:()=> import('./components/RenovMensal/relnotes/relnotes.component').then(c=>c.RelNotesComponent)},
    {path:'RenovMensalEspec',       loadComponent:()=> import('./components/RenovMensal/espect/espect.component').then(c=>c.EspectComponent)},
    {path:'RenovMensalFaq',         loadComponent:()=> import('./components/RenovMensal/faq/faq.component').then(c=>c.FaqComponent)},

    //Empréstimo de Peças
    {path:'EmprestimoEscopo',      loadComponent:()=> import('./components/emprestimo/escopo/escopo.component').then(c=>c.EscopoComponent)},
    {path:'EmprestimoManual',      loadComponent:()=> import('./components/emprestimo/manual/manual.component').then(c=>c.ManualComponent)},
    {path:'EmprestimoRelNotes',    loadComponent:()=> import('./components/emprestimo/relnotes/relnotes.component').then(c=>c.RelNotesComponent)},
    {path:'EmprestimoEspec',       loadComponent:()=> import('./components/emprestimo/espect/espect.component').then(c=>c.EspectComponent)},

    /*
    {path:'Emprestimo',  loadComponent:()=> import('../app/components/emprestimo/emprestimo.component').then(c=>c.EmprestimoComponent)},
    
    {path:'dashboard', loadComponent:()=> import('../app/components/dashboard/dashboard.component').then(c=>c.DashboardComponent)},
    {path:'calculo', loadComponent:()=> import('../app/components/calculo/calculo.component').then(c=>c.CalculoComponent)},
    {path:'paramestab', loadComponent:()=> import('../app/components/paramestab/paramestab.component').then(c=>c.ParamestabComponent)},
    {path:'paramestab', loadComponent:()=> import('../app/components/paramestab/paramestab.component').then(c=>c.ParamestabComponent)},
    {path:'embalagem', loadComponent:()=> import('../app/components/embalagem/embalagem.component').then(c=>c.EmbalagemComponent)},
    {path:'reparos', loadComponent:()=> import('../app/components/reparos/reparos.component').then(c=>c.ReparosComponent)},
    {path:'monitor', loadComponent:()=> import('../app/components/monitor-processos/monitor-processos.component').then(c=>c.MonitorProcessosComponent)},
    {path:'resumofinal', loadComponent:()=> import('../app/components/resumo-final/resumo-final.component').then(c=>c.ResumoFinalComponent)},
    {path:'seletor', loadComponent:()=> import('../app/components/seletor/seletor.component').then(c=>c.SeletorComponent)},
    */
];
