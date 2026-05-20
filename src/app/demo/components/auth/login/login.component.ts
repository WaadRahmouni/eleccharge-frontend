import { Component } from '@angular/core';
import { LayoutService } from 'src/app/layout/service/app.layout.service';
import { AuthService } from 'src/app/services/auth.service';
import { Router } from '@angular/router';

@Component({
    selector: 'app-login',
    templateUrl: './login.component.html',
    styles: [`
        :host ::ng-deep .pi-eye,
        :host ::ng-deep .pi-eye-slash {
            transform:scale(1.6);
            margin-right: 1rem;
            color: var(--primary-color) !important;
        }
    `]
})
export class LoginComponent {

    valCheck: string[] = ['remember'];

email: string = '';
    password!: string;

    role: string | null = null; 
    constructor(public layoutService: LayoutService, private authService: AuthService,
        private router: Router) { }
login() {
        const payload = {
            email: this.email,
            password: this.password
        };

        this.authService.login(payload).subscribe({
            next: (res: any) => {

                const token = res.token || res;

                this.authService.saveToken(token);

                this.role = this.authService.getRole();

                console.log("ROLE =", this.role);

                this.router.navigate(['/']);
            },
            error: () => {
                alert('Email ou mot de passe incorrect');
            }
        });
    }


}
