class LoginPage {
    visit() {
        cy.visit('/login');
        cy.location('pathname').should('eq', '/login');
    }

    preencherEmail(email) {
        cy.get('[data-testid="email"]').clear().type(email);
    }

    preencherSenha(senha) {
        cy.get('[data-testid="senha"]').clear().type(senha, { log: false });
    }

    clicarEntrar() {
        cy.get('[data-testid="entrar"]').click();
    }

    login(email, senha) {
        this.preencherEmail(email);
        this.preencherSenha(senha);
        this.clicarEntrar();
    }
}
export default new LoginPage();
