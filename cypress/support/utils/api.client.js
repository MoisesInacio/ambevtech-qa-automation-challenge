const API_BASE = 'https://serverest.dev';

export const ApiClient = {

    criarUsuario(payload) {
        return cy.request({
            method: 'POST',
            url: `${API_BASE}/usuarios`,
            body: payload,
            failOnStatusCode: false,
        });
    },
    
    login(payload) {
        return cy.request({
            method: 'POST',
            url: `${API_BASE}/login`,
            body: payload,
            failOnStatusCode: false,
        });
    },
};