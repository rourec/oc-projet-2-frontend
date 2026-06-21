import { ComponentFixture, TestBed } from '@angular/core/testing';
import { of, throwError } from 'rxjs';
import { ActivatedRoute, Router } from '@angular/router';

import { LoginComponent } from './login.component';
import { AuthService } from '../../core/service/auth.service';

describe('LoginComponent', () => {
  let component: LoginComponent;
  let fixture: ComponentFixture<LoginComponent>;

  const authServiceMock = {
    login: jest.fn()
  };

  const routerMock = {
    navigateByUrl: jest.fn()
  };

  const activatedRouteMock = {
    snapshot: {
      queryParamMap: {
        get: jest.fn()
      }
    }
  };

  beforeEach(async () => {
    localStorage.clear();
    jest.clearAllMocks();

    activatedRouteMock.snapshot.queryParamMap.get.mockReturnValue('');

    await TestBed.configureTestingModule({
      imports: [LoginComponent],
      providers: [
        { provide: AuthService, useValue: authServiceMock },
        { provide: Router, useValue: routerMock },
        { provide: ActivatedRoute, useValue: activatedRouteMock }
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(LoginComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create the login component', () => {
    expect(component).toBeTruthy();
  });

  it('should initialize login form with empty fields', () => {
    expect(component.loginForm).toBeTruthy();
    expect(component.loginForm.get('login')?.value).toBe('');
    expect(component.loginForm.get('password')?.value).toBe('');
  });

  it('should not call AuthService when form is invalid', () => {
    component.onSubmit();

    expect(component.submitted).toBe(true);
    expect(authServiceMock.login).not.toHaveBeenCalled();
  });

  it('should call AuthService and store token when form is valid', () => {
    const token = 'fake.jwt.token';
    authServiceMock.login.mockReturnValue(of(token));

    component.loginForm.setValue({
      login: 'TP2',
      password: 'kikopolo'
    });

    component.onSubmit();

    expect(authServiceMock.login).toHaveBeenCalledWith({
      login: 'TP2',
      password: 'kikopolo'
    });
    expect(component.loading).toBe(false);
    expect(component.token).toBe(token);
    expect(localStorage.getItem('token')).toBe(token);
  });

  it('should navigate to returnUrl after successful login', () => {
    const token = 'fake.jwt.token';
    component.returnUrl = '/students';
    authServiceMock.login.mockReturnValue(of(token));

    component.loginForm.setValue({
      login: 'TP2',
      password: 'kikopolo'
    });

    component.onSubmit();

    expect(routerMock.navigateByUrl).toHaveBeenCalledWith('/students');
  });

  it('should display an error message when login fails', () => {
    authServiceMock.login.mockReturnValue(throwError(() => new Error('Unauthorized')));

    component.loginForm.setValue({
      login: 'wrong',
      password: 'wrong'
    });

    component.onSubmit();

    expect(component.loading).toBe(false);
    expect(component.errorMessage).toBe('Login ou mot de passe incorrect.');
  });

  it('should reset the form state', () => {
    component.submitted = true;
    component.loading = true;
    component.errorMessage = 'Erreur';
    component.token = 'fake.jwt.token';

    component.loginForm.setValue({
      login: 'TP2',
      password: 'kikopolo'
    });

    component.onReset();

    expect(component.submitted).toBe(false);
    expect(component.loading).toBe(false);
    expect(component.errorMessage).toBe('');
    expect(component.token).toBe('');
    expect(component.loginForm.get('login')?.value).toBeNull();
    expect(component.loginForm.get('password')?.value).toBeNull();
  });
});
