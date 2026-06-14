import { Routes } from '@angular/router';
import { HomeComponent } from './components/home/home.component';
import { DynamicFormComponent } from './components/dynamic-form/dynamic-form.component';
import { AuthGuardComponent } from './components/auth-guard/auth-guard.component';

export const routes: Routes = [
    {
        path: '',
        redirectTo: 'home',
        pathMatch: 'full'
    },
    {
        path: 'home',
        component: HomeComponent
    },
    {
        path: 'dynamic-form',
        component: DynamicFormComponent
    },
    {
        path: 'auth-guard',
        component: AuthGuardComponent
    }
];