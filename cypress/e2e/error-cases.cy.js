describe('E2E error cases', () => {
  it('should display login error when authentication fails', () => {
    cy.intercept('POST', '/api/login', {
      statusCode: 401,
      body: {}
    }).as('loginFailed');

    cy.visit('/login');

    cy.get('input[formControlName="login"]').type('wrong');
    cy.get('input[formControlName="password"]').type('wrong');
    cy.get('button').contains('Login').click();

    cy.wait('@loginFailed');

    cy.contains('Login ou mot de passe incorrect.').should('be.visible');
  });

  it('should display student detail error when student is not found', () => {
    cy.window().then((window) => {
      window.localStorage.setItem('token', 'fake.jwt.token');
    });

    cy.intercept('GET', '/api/students/999', {
      statusCode: 404,
      body: {}
    }).as('getStudentFailed');

    cy.visit('/students/999');

    cy.wait('@getStudentFailed');

    cy.contains('Étudiant introuvable.').should('be.visible');
  });

  it('should display save error when student creation fails', () => {
    cy.window().then((window) => {
      window.localStorage.setItem('token', 'fake.jwt.token');
    });

    cy.intercept('POST', '/api/students', {
      statusCode: 500,
      body: {}
    }).as('createStudentFailed');

    cy.visit('/students/new');

    cy.get('input[formControlName="firstName"]').type('Jean');
    cy.get('input[formControlName="lastName"]').type('Dupont');
    cy.get('input[formControlName="email"]').type('jean.dupont@test.fr');

    cy.get('button').contains('Create').click();

    cy.wait('@createStudentFailed');

    cy.contains('Erreur lors de l’enregistrement.').should('be.visible');
  });

  it('should not delete student when confirmation is cancelled', () => {
    cy.window().then((window) => {
      window.localStorage.setItem('token', 'fake.jwt.token');
    });

    cy.intercept('GET', '/api/students', {
      statusCode: 200,
      body: [
        {
          id: 1,
          firstName: 'Jean',
          lastName: 'Dupont',
          email: 'jean.dupont@test.fr'
        }
      ]
    }).as('getStudents');

    cy.intercept('DELETE', '/api/students/1', {
      statusCode: 204,
      body: null
    }).as('deleteStudent');

    cy.visit('/students');

    cy.wait('@getStudents');

    cy.window().then((window) => {
      cy.stub(window, 'confirm').returns(false);
    });

    cy.get('button').contains('Delete').click();

    cy.get('@deleteStudent.all').should('have.length', 0);
  });
});
