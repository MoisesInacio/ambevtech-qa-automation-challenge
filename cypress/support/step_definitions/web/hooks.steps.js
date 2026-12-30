import { Before } from '@badeball/cypress-cucumber-preprocessor';

Before({ tags: '@e2e' }, () => {
    cy.setupAdminViaApi();
});