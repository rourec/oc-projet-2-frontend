import { ComponentFixture, TestBed } from '@angular/core/testing';
import { of, throwError } from 'rxjs';
import { ActivatedRoute, Router } from '@angular/router';

import { StudentFormComponent } from './student-form.component';
import { StudentService } from '../../core/service/student.service';
import { Student } from '../../core/models/Student';

describe('StudentFormComponent', () => {
  let component: StudentFormComponent;
  let fixture: ComponentFixture<StudentFormComponent>;

  const student: Student = {
    id: 1,
    firstName: 'Jean',
    lastName: 'Dupont',
    email: 'jean.dupont@test.fr'
  };

  const studentServiceMock = {
    findById: jest.fn(),
    create: jest.fn(),
    update: jest.fn()
  };

  const routerMock = {
    navigate: jest.fn()
  };

  const activatedRouteMock = {
    snapshot: {
      paramMap: {
        get: jest.fn()
      }
    },
    url: of([]),
    params: of({}),
    queryParams: of({}),
    fragment: of(null),
    data: of({}),
    outlet: 'primary',
    component: null,
    routeConfig: null,
    root: null,
    parent: null,
    firstChild: null,
    children: [],
    pathFromRoot: []
  };

  async function configureTestingModule(idParam: string | null = null) {
    jest.clearAllMocks();

    activatedRouteMock.snapshot.paramMap.get.mockReturnValue(idParam);
    studentServiceMock.findById.mockReturnValue(of(student));
    studentServiceMock.create.mockReturnValue(of(student));
    studentServiceMock.update.mockReturnValue(of(student));

await TestBed.configureTestingModule({
  imports: [StudentFormComponent],
  providers: [
    { provide: StudentService, useValue: studentServiceMock },
    { provide: Router, useValue: routerMock },
    { provide: ActivatedRoute, useValue: activatedRouteMock }
  ]
})
.overrideComponent(StudentFormComponent, {
  set: {
    template: ''
  }
})
.compileComponents();

    fixture = TestBed.createComponent(StudentFormComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  }

  it('should create the student form component', async () => {
    await configureTestingModule();

    expect(component).toBeTruthy();
  });

  it('should initialize form in create mode', async () => {
    await configureTestingModule();

    expect(component.isEditMode).toBe(false);
    expect(component.studentId).toBeUndefined();
    expect(component.studentForm.get('firstName')?.value).toBe('');
    expect(component.studentForm.get('lastName')?.value).toBe('');
    expect(component.studentForm.get('email')?.value).toBe('');
  });

  it('should initialize form in edit mode and load student', async () => {
    await configureTestingModule('1');

    expect(component.isEditMode).toBe(true);
    expect(component.studentId).toBe(1);
    expect(studentServiceMock.findById).toHaveBeenCalledWith(1);
    expect(component.studentForm.get('firstName')?.value).toBe('Jean');
    expect(component.studentForm.get('lastName')?.value).toBe('Dupont');
    expect(component.studentForm.get('email')?.value).toBe('jean.dupont@test.fr');
  });

  it('should set error message when student loading fails', async () => {
    await configureTestingModule('1');

    studentServiceMock.findById.mockReturnValue(throwError(() => new Error('Not found')));

    component.loadStudent(1);

    expect(component.loading).toBe(false);
    expect(component.errorMessage).toBe('Étudiant introuvable.');
  });

  it('should not submit when form is invalid', async () => {
    await configureTestingModule();

    component.onSubmit();

    expect(component.submitted).toBe(true);
    expect(studentServiceMock.create).not.toHaveBeenCalled();
    expect(studentServiceMock.update).not.toHaveBeenCalled();
  });

  it('should create student when form is valid in create mode', async () => {
    await configureTestingModule();

    component.studentForm.setValue({
      firstName: 'Jean',
      lastName: 'Dupont',
      email: 'jean.dupont@test.fr'
    });

    component.onSubmit();

    expect(studentServiceMock.create).toHaveBeenCalledWith({
      firstName: 'Jean',
      lastName: 'Dupont',
      email: 'jean.dupont@test.fr'
    });
    expect(routerMock.navigate).toHaveBeenCalledWith(['/students']);
  });

  it('should update student when form is valid in edit mode', async () => {
    await configureTestingModule('1');

    component.studentForm.setValue({
      firstName: 'Jean',
      lastName: 'Martin',
      email: 'jean.martin@test.fr'
    });

    component.onSubmit();

    expect(studentServiceMock.update).toHaveBeenCalledWith(1, {
      firstName: 'Jean',
      lastName: 'Martin',
      email: 'jean.martin@test.fr'
    });
    expect(routerMock.navigate).toHaveBeenCalledWith(['/students']);
  });

  it('should set error message when save fails', async () => {
    await configureTestingModule();

    studentServiceMock.create.mockReturnValue(throwError(() => new Error('Save error')));

    component.studentForm.setValue({
      firstName: 'Jean',
      lastName: 'Dupont',
      email: 'jean.dupont@test.fr'
    });

    component.onSubmit();

    expect(component.loading).toBe(false);
    expect(component.errorMessage).toBe('Erreur lors de l’enregistrement.');
  });
});
