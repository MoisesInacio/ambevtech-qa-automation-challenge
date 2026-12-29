Cypress.Commands.add('apiRequest', (options) => {
  const defaultOptions = {
    failOnStatusCode: false,
    headers: {
      'Content-Type': 'application/json',
      ...options.headers,
    },
  };

  return cy.request({ ...defaultOptions, ...options });

});