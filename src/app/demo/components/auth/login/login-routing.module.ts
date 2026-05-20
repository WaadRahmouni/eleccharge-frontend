import { NgModule } from '@angular/core';
import { RouterModule } from '@angular/router';
import { LoginComponent } from './login.component';
import { GuestGuard } from 'src/app/guards/guest.guard';

@NgModule({
    imports: [RouterModule.forChild([
        { path: '', component: LoginComponent, canActivate : [GuestGuard] }
    ])],
    exports: [RouterModule]
})
export class LoginRoutingModule { }
