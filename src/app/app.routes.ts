import { Routes } from '@angular/router';
import { HomeComponent } from './home/home.component';
import { RecipesComponent } from './recipes/recipes.component';
import { AboutComponent } from './about/about.component';
import { LoginComponent } from './login/login.component';
import { RegisterComponent } from './register/register.component';
import { ViewRecipesComponent } from './view-recipes/view-recipes.component';
import { SavedRecipesComponent } from './saved-recipes/saved-recipes.component';
import { ContactComponent } from './contact/contact.component';
import { authGuard } from './guard/auth.guard';
import { PnfComponent } from './pnf/pnf.component';

export const routes: Routes = [
    // admin path- using lazyloading
    {
        path:"admin",canActivate:[authGuard],loadChildren:()=>import('./admin/admin.module').then(m=>m.AdminModule)
    },

    // client paths
    {path:"",component:HomeComponent},
    {path:"all-recipes",component:RecipesComponent},
    {path:"contact",component:ContactComponent},
    {path:"about",component:AboutComponent},
    {path:"login",component:LoginComponent},
    {path:"register",component:RegisterComponent},
    {path:"view/:id/recipe",canActivate:[authGuard],component:ViewRecipesComponent},
    {path:"saved-recipes",canActivate:[authGuard],component:SavedRecipesComponent},
    {path:"**",component:PnfComponent},


];
