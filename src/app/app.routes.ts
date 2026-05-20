import { Routes } from '@angular/router';

import { HomeComponent }
  from './preservation/presentation/pages/home/home';

import { NewPreservationItemComponent }
  from './preservation/presentation/pages/new-preservation-item/new-preservation-item';

import { PageNotFoundComponent }
  from './shared/presentation/components/page-not-found/page-not-found';

export const routes: Routes = [

  {
    path:'',

    redirectTo:'home',

    pathMatch:'full'
  },

  {
    path:'home',

    component:
    HomeComponent
  },

  {
    path:
      'preservation/new',

    component:
    NewPreservationItemComponent
  },

  {

    path:'**',

    component:
    PageNotFoundComponent

  }

];
