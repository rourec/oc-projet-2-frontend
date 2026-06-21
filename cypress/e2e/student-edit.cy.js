describe('Student edit page', () => {
  beforeEach(() => {
    cy.window().then((window) => {
      window.localStorage.setItem('token', 'fake.jwt.token');
    });
  });

  it('should edit a student', () => {
    cy.intercept('GET', '/api/students/1', {
      statusCode: 200,
      body: {
        id: 1,
        firstName: 'Jean',
        lastName: 'Dupont',
        email: 'jean.dupont@test.fr'
      }
    }).as('getStudent');

    cy.intercept('PUT', '/api/students/1', {
      statusCode: 200,
      body: {
        id: 1,
        firstName: 'Jean',
        lastName: 'Martin',
        email: 'jean.martin@test.fr'
      }
    }).as('updateStudent');

    cy.intercept('GET', '/api/students', {
      statusCode: 200,
      body: []
    }).as('getStudents');

    cy.visit('/students/1/edit');

    cy.wait('@getStudent');

    cy.get('input[formControlName="lastName"]').clear().type('Martin');
    cy.get('input[formControlName="email"]').clear().type('jean.martin@test.fr');

    cy.get('button').contains('Update').click();

    cy.wait('@updateStudent').its('request.body').should('deep.equal', {
      firstName: 'Jean',
      lastName: 'Martin',
      email: 'jean.martin@test.fr'
    });

    cy.url().should('include', '/students');
  });
});
