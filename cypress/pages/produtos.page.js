class ProdutosPage {

    preencherNome(nome) {
        cy.get('[data-testid="nome"]').clear().type(nome);
    }

    preencherPreco(preco) {
        cy.get('[data-testid="preco"]').clear().type(String(preco));
    }

    preencherDescricao(descricao) {
        cy.get('[data-testid="descricao"]').clear().type(descricao);
    }

    preencherQuantidade(quantidade) {
        cy.get('[data-testid="quantity"]').clear().type(String(quantidade));
    }
    
    clicarCadastrar() {
        cy.contains('button', /^Cadastrar$/i).click();
    }

    cadastrarProduto(produto) {
        this.preencherNome(produto.nome);
        this.preencherPreco(produto.preco);
        this.preencherDescricao(produto.descricao);
        this.preencherQuantidade(produto.quantidade);
        this.clicarCadastrar();
    }

    validarProdutoNaLista(nome) {
        cy.contains('table tbody tr', nome).should('be.visible');
    }
}


export default new ProdutosPage();