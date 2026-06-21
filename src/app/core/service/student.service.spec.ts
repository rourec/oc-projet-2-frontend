import { TestBed } from '@angular/core/testing';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { provideHttpClient } from '@angular/common/http';

import { StudentService } from './student.service';
import { Student } from '../models/Student';

describe('StudentService', () => {
  let service: StudentService;
  let httpTestingController: HttpTestingController;

  const token = 'fake.jwt.token';

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [
        StudentService,
        provideHttpClient(),
        provideHttpClientTesting()
      ]
    });

    service = TestBed.inject(StudentService);
    httpTestingController = TestBed.inject(HttpTestingController);

    localStorage.setItem('token', token);
  });

  afterEach(() => {
    httpTestingController.verify();
    localStorage.clear();
  });

  it('should call GET /api/students and return students', () => {
    const expectedStudents: Student[] = [
      {
        id: 1,
        firstName: 'Jean',
        lastName: 'Dupont',
        email: 'jean.dupont@test.fr'
      }
    ];

    service.findAll().subscribe((students) => {
      expect(students).toEqual(expectedStudents);
    });

    const request = httpTestingController.expectOne('/api/students');

    expect(request.request.method).toBe('GET');
    expect(request.request.headers.get('Authorization')).toBe(`Bearer ${token}`);

    request.flush(expectedStudents);
  });

  it('should call GET /api/students/{id} and return one student', () => {
    const expectedStudent: Student = {
      id: 1,
      firstName: 'Jean',
      lastName: 'Dupont',
      email: 'jean.dupont@test.fr'
    };

    service.findById(1).subscribe((student) => {
      expect(student).toEqual(expectedStudent);
    });

    const request = httpTestingController.expectOne('/api/students/1');

    expect(request.request.method).toBe('GET');
    expect(request.request.headers.get('Authorization')).toBe(`Bearer ${token}`);

    request.flush(expectedStudent);
  });

  it('should call POST /api/students and create a student', () => {
    const studentToCreate: Student = {
      firstName: 'Jean',
      lastName: 'Dupont',
      email: 'jean.dupont@test.fr'
    };

    const createdStudent: Student = {
      id: 1,
      ...studentToCreate
    };

    service.create(studentToCreate).subscribe((student) => {
      expect(student).toEqual(createdStudent);
    });

    const request = httpTestingController.expectOne('/api/students');

    expect(request.request.method).toBe('POST');
    expect(request.request.body).toEqual(studentToCreate);
    expect(request.request.headers.get('Authorization')).toBe(`Bearer ${token}`);

    request.flush(createdStudent);
  });

  it('should call PUT /api/students/{id} and update a student', () => {
    const studentToUpdate: Student = {
      firstName: 'Jean',
      lastName: 'Martin',
      email: 'jean.martin@test.fr'
    };

    const updatedStudent: Student = {
      id: 1,
      ...studentToUpdate
    };

    service.update(1, studentToUpdate).subscribe((student) => {
      expect(student).toEqual(updatedStudent);
    });

    const request = httpTestingController.expectOne('/api/students/1');

    expect(request.request.method).toBe('PUT');
    expect(request.request.body).toEqual(studentToUpdate);
    expect(request.request.headers.get('Authorization')).toBe(`Bearer ${token}`);

    request.flush(updatedStudent);
  });

  it('should call DELETE /api/students/{id}', () => {
    service.delete(1).subscribe((response) => {
      expect(response).toBeNull();
    });

    const request = httpTestingController.expectOne('/api/students/1');

    expect(request.request.method).toBe('DELETE');
    expect(request.request.headers.get('Authorization')).toBe(`Bearer ${token}`);

    request.flush(null);
  });
});
