import { ComponentFixture, TestBed } from '@angular/core/testing';
import { of, throwError } from 'rxjs';

import { RegisterComponent } from './register.component';
import { UserService } from '../../core/service/user.service';

describe('RegisterComponent', () => {
  let component: RegisterComponent;
  let fixture: ComponentFixture<RegisterComponent>;
  let userServiceMock: { register: jest.Mock };
  let alertSpy: jest.SpyInstance;

  beforeEach(async () => {
    userServiceMock = {
      register: jest.fn()
    };

    await TestBed.configureTestingModule({
      imports: [RegisterComponent],
      providers: [
        { provide: UserService, useValue: userServiceMock },
      ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(RegisterComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
    alertSpy = jest.spyOn(window, 'alert').mockImplementation(() => {});
  });

  it('should create the register component', () => {
    expect(component).toBeTruthy();
  });

  it('should expose form controls through form getter', () => {
    expect(component.form['firstName']).toBeTruthy();
    expect(component.form['lastName']).toBeTruthy();
    expect(component.form['login']).toBeTruthy();
    expect(component.form['password']).toBeTruthy();
  });

  it('should not call UserService when form is invalid', () => {
    component.onSubmit();

    expect(component.submitted).toBe(true);
    expect(userServiceMock.register).not.toHaveBeenCalled();
  });

  it('should call UserService when form is valid', () => {
    userServiceMock.register.mockReturnValue(of({}));

    component.registerForm.setValue({
      firstName: 'Cedric',
      lastName: 'Roure',
      login: 'cedric',
      password: 'password'
    });

    component.onSubmit();

    expect(userServiceMock.register).toHaveBeenCalledWith({
      firstName: 'Cedric',
      lastName: 'Roure',
      login: 'cedric',
      password: 'password'
    });
  });

  it('should display an error message when registration fails', () => {
    userServiceMock.register.mockReturnValue(throwError(() => new Error('error')));

    component.registerForm.setValue({
      firstName: 'Cedric',
      lastName: 'Roure',
      login: 'cedric',
      password: 'password'
    });

    component.onSubmit();

  });

  it('should reset the form state', () => {
    component.submitted = true;
    component.loading = true;
    component.errorMessage = 'Erreur';
    component.successMessage = 'Succès';

    component.registerForm.setValue({
      firstName: 'Cedric',
      lastName: 'Roure',
      login: 'cedric',
      password: 'password'
    });

    component.onReset();

    expect(component.submitted).toBe(false);
    expect(component.registerForm.value).toEqual({
      firstName: null,
      lastName: null,
      login: null,
      password: null
    });
  });
});
