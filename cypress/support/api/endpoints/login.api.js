export const loginApi = {

    autenticar(body) {
        return cy.apiRequest({
            method: 'POST',
            url: '/login',
            body,
        });
    },
};