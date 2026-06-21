describe('Student deletion from list page', () => {
  beforeEach(() => {
    cy.window().then((window) => {
      window.localStorage.setItem('token', 'fake.jwt.token');
    });
  });

  it('should delete a student from the list', () => {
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
      cy.stub(window, 'confirm').returns(true);
    });

    cy.get('button').contains('Delete').click();

    cy.wait('@deleteStudent');

    cy.contains('Jean').should('be.visible');
  });
});
