describe('Student creation page', () => {
  beforeEach(() => {
    cy.window().then((window) => {
      window.localStorage.setItem('token', 'fake.jwt.token');
    });
  });

  it('should create a student', () => {
    cy.intercept('POST', '/api/students', {
      statusCode: 201,
      body: {
        id: 1,
        firstName: 'Jean',
        lastName: 'Dupont',
        email: 'jean.dupont@test.fr'
      }
    }).as('createStudent');

    cy.intercept('GET', '/api/students', {
      statusCode: 200,
      body: []
    }).as('getStudents');

    cy.visit('/students/new');

    cy.get('input[formControlName="firstName"]').type('Jean');
    cy.get('input[formControlName="lastName"]').type('Dupont');
    cy.get('input[formControlName="email"]').type('jean.dupont@test.fr');

    cy.get('button').contains('Create').click();

    cy.wait('@createStudent').its('request.body').should('deep.equal', {
      firstName: 'Jean',
      lastName: 'Dupont',
      email: 'jean.dupont@test.fr'
    });

    cy.url().should('include', '/students');
  });
});
