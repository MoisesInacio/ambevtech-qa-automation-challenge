export const carrinhosApi = {

    cadastrar(body, token) {
        return cy.apiRequest({
            method: 'POST',
            url: '/carrinhos',
            body,
            headers: { Authorization: token },
        });
    },

    concluirCompra(token) {
        return cy.apiRequest({
            method: 'DELETE',
            url: '/carrinhos/concluir-compra',
            headers: { Authorization: token },
        });
    },
};