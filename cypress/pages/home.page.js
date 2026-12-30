class HomePage {

    validarAreaAdmin() {
        cy.url().should('include', '/admin');
        cy.get('h1').should('be.visible').and('contain.text', 'Bem Vindo');
    }

    validarOpcaoCadastrarUsuarios() {
        cy.get('[data-testid="cadastrar-usuarios"]').should('be.visible');
    }

    irParaCadastrarUsuarios() {
        cy.get('[data-testid="cadastrar-usuarios"]').click();
    }

    irParaListarUsuarios() {
        cy.get('[data-testid="listar-usuarios"]').click();
    }

    irParaCadastrarProdutos() {
        cy.get('[data-testid="cadastrar-produtos"]').click();
    }

    irParaListarProdutos() {
        cy.get('[data-testid="listar-produtos"]').click();
    }
}

export default new HomePage();