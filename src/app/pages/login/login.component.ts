import { Component, DestroyRef, inject, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { MaterialModule } from '../../shared/material.module';
import { AuthService } from '../../core/service/auth.service';
import { Login } from '../../core/models/Login';

@Component({
  selector: 'app-login',
  imports: [CommonModule, MaterialModule],
  templateUrl: './login.component.html',
  standalone: true,
  styleUrl: './login.component.css'
})
export class LoginComponent implements OnInit {
  private authService = inject(AuthService);
  private formBuilder = inject(FormBuilder);
  private destroyRef = inject(DestroyRef);
  private router = inject(Router);
  private route = inject(ActivatedRoute);

  loginForm: FormGroup = new FormGroup({});
  submitted = false;
  loading = false;
  errorMessage = '';
  token = '';
  returnUrl = '';

  ngOnInit() {
    this.returnUrl = this.route.snapshot.queryParamMap.get('returnUrl') || '';

    if (localStorage.getItem('token') && this.returnUrl) {
      this.router.navigateByUrl(this.returnUrl);
      return;
    }

    this.loginForm = this.formBuilder.group({
      login: ['', Validators.required],
      password: ['', Validators.required]
    });
  }

  get form() {
    return this.loginForm.controls;
  }

  onSubmit(): void {
    this.submitted = true;
    this.errorMessage = '';
    this.token = '';

    if (this.loginForm.invalid) {
      return;
    }

    this.loading = true;

    const loginRequest: Login = {
      login: this.loginForm.get('login')?.value,
      password: this.loginForm.get('password')?.value
    };

    this.authService.login(loginRequest)
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe({
        next: (token: string) => {
          this.loading = false;
          this.token = token;
          localStorage.setItem('token', token);

          if (this.returnUrl) {
            this.router.navigateByUrl(this.returnUrl);
          }
        },
        error: () => {
          this.loading = false;
          this.errorMessage = 'Login ou mot de passe incorrect.';
        }
      });
  }

  onReset(): void {
    this.submitted = false;
    this.loading = false;
    this.errorMessage = '';
    this.token = '';
    this.loginForm.reset();
  }
}
