import { ComponentFixture, TestBed } from '@angular/core/testing';
import { of, throwError } from 'rxjs';

import { StudentsListComponent } from './students-list.component';
import { StudentService } from '../../core/service/student.service';
import { Student } from '../../core/models/Student';
import { provideRouter } from '@angular/router';

describe('StudentsListComponent', () => {
  let component: StudentsListComponent;
  let fixture: ComponentFixture<StudentsListComponent>;

  const students: Student[] = [
    {
      id: 1,
      firstName: 'Jean',
      lastName: 'Dupont',
      email: 'jean.dupont@test.fr'
    }
  ];

  const studentServiceMock = {
    findAll: jest.fn(),
    delete: jest.fn()
  };

  beforeEach(async () => {
    jest.clearAllMocks();

    studentServiceMock.findAll.mockReturnValue(of(students));

    await TestBed.configureTestingModule({
      imports: [StudentsListComponent],
      providers: [
        { provide: StudentService, useValue: studentServiceMock },
	provideRouter([])
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(StudentsListComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create the students list component', () => {
    expect(component).toBeTruthy();
  });

  it('should load students on init', () => {
    expect(studentServiceMock.findAll).toHaveBeenCalled();
    expect(component.students).toEqual(students);
    expect(component.loading).toBe(false);
    expect(component.errorMessage).toBe('');
  });

  it('should set an error message when loading students fails', () => {
    studentServiceMock.findAll.mockReturnValue(throwError(() => new Error('Error')));

    component.loadStudents();

    expect(component.loading).toBe(false);
    expect(component.errorMessage).toBe('Erreur lors du chargement des étudiants.');
  });

  it('should not delete student when id is missing', () => {
    component.deleteStudent(undefined);

    expect(studentServiceMock.delete).not.toHaveBeenCalled();
  });

  it('should not delete student when confirmation is cancelled', () => {
    jest.spyOn(window, 'confirm').mockReturnValue(false);

    component.deleteStudent(1);

    expect(studentServiceMock.delete).not.toHaveBeenCalled();
  });

  it('should delete student and reload list when confirmed', () => {
    jest.spyOn(window, 'confirm').mockReturnValue(true);
    studentServiceMock.delete.mockReturnValue(of(undefined));
    const loadStudentsSpy = jest.spyOn(component, 'loadStudents');

    component.deleteStudent(1);

    expect(studentServiceMock.delete).toHaveBeenCalledWith(1);
    expect(loadStudentsSpy).toHaveBeenCalled();
  });

  it('should set an error message when delete fails', () => {
    jest.spyOn(window, 'confirm').mockReturnValue(true);
    studentServiceMock.delete.mockReturnValue(throwError(() => new Error('Error')));

    component.deleteStudent(1);

    expect(component.errorMessage).toBe('Erreur lors de la suppression.');
  });
});
