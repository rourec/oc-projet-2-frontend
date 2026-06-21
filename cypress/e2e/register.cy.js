describe('Register page', () => {
  it('should register a new user', () => {
    cy.intercept('POST', '/api/register', {
      statusCode: 201,
      body: {}
    }).as('registerRequest');

    cy.visit('/register');

    cy.get('input[formControlName="firstName"]').type('Jean');
    cy.get('input[formControlName="lastName"]').type('Dupont');
    cy.get('input[formControlName="login"]').type('jean.dupont');
    cy.get('input[formControlName="password"]').type('password');

    cy.get('button').contains('Register').click();

    cy.wait('@registerRequest').its('request.body').should('deep.equal', {
      firstName: 'Jean',
      lastName: 'Dupont',
      login: 'jean.dupont',
      password: 'password'
    });
  });
});
