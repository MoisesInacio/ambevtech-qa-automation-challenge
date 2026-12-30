// ***********************************************
// This example commands.js shows you how to
// create various custom commands and overwrite
// existing commands.
//
// For more comprehensive examples of custom
// commands please read more here:
// https://on.cypress.io/custom-commands
// ***********************************************
//
//
// -- This is a parent command --
// Cypress.Commands.add('login', (email, password) => { ... })
//
//
// -- This is a child command --
// Cypress.Commands.add('drag', { prevSubject: 'element'}, (subject, options) => { ... })
//
//
// -- This is a dual command --
// Cypress.Commands.add('dismiss', { prevSubject: 'optional'}, (subject, options) => { ... })
//
//
// -- This will overwrite an existing command --
// Cypress.Commands.overwrite('visit', (originalFn, url, options) => { ... })

import { ApiClient } from './utils/api.client';
import { DataFactory } from './utils/data.factory';


Cypress.Commands.add('setupAdminViaApi', () => {

    const admin = DataFactory.adminFixo();


    ApiClient.criarUsuario({
        nome: admin.nome,
        email: admin.email,
        password: admin.password,
        administrador: admin.administrador,
    }).then((res) => {
        expect([201, 400]).to.include(res.status); 
    });


    ApiClient.login({
        email: admin.email,
        password: admin.password,
    }).then((res) => {
        expect(res.status).to.eq(200);
        expect(res.body).to.have.property('authorization');
        Cypress.env('adminAuth', res.body.authorization);
    });
});

