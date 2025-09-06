import { Routes } from '@angular/router';
import { LoginPageComponent } from './Pages/login-page/login-page.component';
import { RegisterPageComponent } from './Pages/register-page/register-page.component';

export const routes: Routes = [

    {
        path :"",
        redirectTo : 'Login',
        pathMatch:'full'
    },{
        path:'Login',
        component:LoginPageComponent
    },{
        path:'Register',
        component:RegisterPageComponent
    }
];
