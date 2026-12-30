const API_BASE_URL = 'https://serverest.dev';

Cypress.Commands.add('apiRequest', (options) => {
  const defaultOptions = {
    failOnStatusCode: false,
    headers: {
      'Content-Type': 'application/json',
      ...options.headers,
    },
  };

  return cy.request({
    ...defaultOptions,
    ...options,
    url: new URL(options.url, API_BASE_URL).toString(),
  });
});
