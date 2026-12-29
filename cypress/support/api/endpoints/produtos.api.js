export const produtosApi = {

    cadastrar(body, token) {
        return cy.apiRequest({
            method: 'POST',
            url: '/produtos',
            body,
            headers: token ? { Authorization: token } : {},
        });
    },

    listar() {
        return cy.apiRequest({
            method: 'GET',
            url: '/produtos',
        });
    },

    excluir(id, token) {
        return cy.apiRequest({
            method: 'DELETE',
            url: `/produtos/${id}`,
            headers: { Authorization: token },
        });
    },
};