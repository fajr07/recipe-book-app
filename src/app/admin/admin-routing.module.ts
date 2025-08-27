import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { DashboardComponent } from './dashboard/dashboard.component';
import { RecipeListComponent } from './recipe-list/recipe-list.component';
import { ManageRecipesComponent } from './manage-recipes/manage-recipes.component';
import { UsersListComponent } from './users-list/users-list.component';
import { DownloadComponent } from './download/download.component';
import { RequestComponent } from './request/request.component';

const routes: Routes = [
  // http://localhost:4200/admin
  {
    path:"",component:DashboardComponent
  },
  // http://localhost:4200/admin/all-recipes
  {
    path:"all-recipes",component:RecipeListComponent
  },
  // http://localhost:4200/admin/recipes/add
  {
    path:"recipes/add",component:ManageRecipesComponent
  },
  {
    path:"recipes/edit/:id",component:ManageRecipesComponent
  },
  // http://localhost:4200/admin/all-users
  {
    path:"all-users",component:UsersListComponent
  },
  // http://localhost:4200/admin/all-downloads
  {
    path:"all-downloads",component:DownloadComponent
  },
  // http://localhost:4200/admin/all-request
  {
    path:"all-request",component:RequestComponent
  },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class AdminRoutingModule { }
