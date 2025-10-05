import { Routes } from '@angular/router';
import { ApresentacaoPage } from './apresentacao/apresentacao.page';
import { Pagina1Page } from './pagina1/pagina1.page';
import { Pagina2Page } from './pagina2/pagina2.page';

export const appRoutes: Routes = [
  { path: '', redirectTo: 'apresentacao', pathMatch: 'full' },
  { path: 'apresentacao', component: ApresentacaoPage },
  { path: 'pagina1', component: Pagina1Page },
  { path: 'pagina2', component: Pagina2Page },
];


