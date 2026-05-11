import { Routes } from '@angular/router';
import { App } from './app';
import { InicioComponent } from './components/inicio/inicio';
import { Punto1 } from './components/punto1/punto1';    
import { Punto2 } from './components/punto2/punto2'; 
import { Punto3 } from './components/punto3/punto3';
import { Inscripciones } from './components/inscripciones/inscripciones';

export const routes: Routes = [
    {path:'inicio',title:'Página de Inicio',component:InicioComponent},
    {path:'punto1',title:'Mi Slider Personalizado',component:Punto1},
    {path:'punto2',title:'Mis productos',component:Punto2},
    {path:'punto3',title:'Juego',component: Punto3},
    {path:'inscripciones',title:'Inscripciones',component:Inscripciones},
    {path:'',redirectTo:'/inicio',pathMatch:'full'},
    {path: '**', redirectTo: '/header'}
];
