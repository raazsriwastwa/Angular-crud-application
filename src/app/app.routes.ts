import { Routes } from '@angular/router';
import { User } from './Components/user/user';

export const routes: Routes = [

    {    path:'',
        redirectTo:'user',
        pathMatch:'full'
    },

    {
path:'user',
component:User,


    }



];
