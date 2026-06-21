describe('Student detail page', () => {
  beforeEach(() => {
    cy.window().then((window) => {
      window.localStorage.setItem('token', 'fake.jwt.token');
    });
  });

  it('should display student details', () => {
    cy.intercept('GET', '/api/students/1', {
      statusCode: 200,
      body: {
        id: 1,
        firstName: 'Jean',
        lastName: 'Dupont',
        email: 'jean.dupont@test.fr'
      }
    }).as('getStudent');

    cy.visit('/students/1');

    cy.wait('@getStudent');

    cy.contains('Student detail').should('be.visible');
    cy.contains('ID:').should('be.visible');
    cy.contains('1').should('be.visible');
    cy.contains('First name:').should('be.visible');
    cy.contains('Jean').should('be.visible');
    cy.contains('Last name:').should('be.visible');
    cy.contains('Dupont').should('be.visible');
    cy.contains('Email:').should('be.visible');
    cy.contains('jean.dupont@test.fr').should('be.visible');
  });
});
