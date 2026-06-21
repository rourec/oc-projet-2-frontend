describe('Login page', () => {
  it('should authenticate user and store JWT token', () => {
    cy.intercept('POST', '/api/login', {
      statusCode: 200,
      body: 'fake.jwt.token'
    }).as('loginRequest');

    cy.visit('/login');

    cy.get('input[formControlName="login"]').type('TP2');
    cy.get('input[formControlName="password"]').type('kikopolo');
    cy.get('button').contains('Login').click();

    cy.wait('@loginRequest');

    cy.window().then((window) => {
      expect(window.localStorage.getItem('token')).to.equal('fake.jwt.token');
    });

    cy.contains('Authentication successful').should('be.visible');
  });
});
