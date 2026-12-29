export const usuariosApi = {

    cadastrar(body) {
        return cy.apiRequest({
            method: 'POST',
            url: '/usuarios',
            body,
        });
    },


    listar() {
        return cy.apiRequest({
            method: 'GET',
            url: '/usuarios',
        });
    },


    buscarPorId(id) {
        return cy.apiRequest({
            method: 'GET',
            url: `/usuarios/${id}`,
        });
    },


    excluir(id) {
        return cy.apiRequest({
            method: 'DELETE',
            url: `/usuarios/${id}`,
        });
    },
};