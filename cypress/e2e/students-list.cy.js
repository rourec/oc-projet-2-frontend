describe('Students list page', () => {
  beforeEach(() => {
    cy.window().then((window) => {
      window.localStorage.setItem('token', 'fake.jwt.token');
    });
  });

  it('should display students list', () => {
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

    cy.visit('/students');

    cy.wait('@getStudents');

    cy.contains('Students').should('be.visible');
    cy.contains('Jean').should('be.visible');
    cy.contains('Dupont').should('be.visible');
    cy.contains('jean.dupont@test.fr').should('be.visible');
  });
});
