class UsuariosPage {

    preencherNome(nome) {
        cy.get('[data-testid="nome"]').clear().type(nome);
    }

    preencherEmail(email) {
        cy.get('[data-testid="email"]').clear().type(email);
    }

    preencherSenha(senha) {
        cy.get('[data-testid="password"]').clear().type(senha, { log: false });
    }

    marcarAdministrador() {
        cy.get('[data-testid="checkbox"]').check();
    }

    desmarcarAdministradorSeMarcado() {
        cy.get('[data-testid="checkbox"]').then(($checkbox) => {
            if ($checkbox.is(':checked')) {
                cy.wrap($checkbox).uncheck();
            }
        });
    }

    clicarCadastrar() {
        cy.get('[data-testid="cadastrarUsuario"]').click();
    }

    cadastrarUsuario({ nome, email, password, administrador }) {
        this.preencherNome(nome);
        this.preencherEmail(email);
        this.preencherSenha(password);
        if (administrador) {
            this.marcarAdministrador();
        } else {
            this.desmarcarAdministradorSeMarcado();
        }
        this.clicarCadastrar();
    }

    validarMensagemErroEmailDuplicado() {
        cy.get('[role="alert"]')
            .should('be.visible')
            .and('contain.text', 'Este email já está sendo usado');
    }

    validarUsuarioNaLista(email) {
        cy.contains('table tbody tr', email).should('be.visible');
    }
}

export default new UsuariosPage();