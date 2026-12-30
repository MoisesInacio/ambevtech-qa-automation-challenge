import { Given, When, Then } from '@badeball/cypress-cucumber-preprocessor';
import loginPage from '../../../pages/login.page';
import homePage from '../../../pages/home.page';
import usuariosPage from '../../../pages/usuarios.page';
import produtosPage from '../../../pages/produtos.page';
import { DataFactory } from '../../utils/data.factory';
import { ApiClient } from '../../utils/api.client';


Given('que acesso a página de login do ServeRest Front', () => {
    loginPage.visit();
});


Given('que estou autenticado como administrador', () => {
    loginPage.visit();
    cy.intercept('POST', '**/login').as('postLoginFront');
    loginPage.login('admin@qa.com', 'teste123');
    cy.wait('@postLoginFront').its('response.statusCode').should('be.oneOf', [200, 201]);
    homePage.validarAreaAdmin();
});


When('realizo login com credenciais de administrador válidas', () => {
    cy.intercept('POST', '**/login').as('postLogin');
    loginPage.login('admin@qa.com', 'teste123');
    cy.wait('@postLogin').its('response.statusCode').should('eq', 200);
});


Then('devo ser redirecionado para a área administrativa', () => {
    homePage.validarAreaAdmin();
});


Then('devo visualizar a opção de cadastrar usuários', () => {
    homePage.validarOpcaoCadastrarUsuarios();
});


When('cadastro um novo usuário comum com dados dinâmicos', () => {
    const usuario = DataFactory.usuario({ administrador: 'false' });
    Cypress.env('usuarioCadastrado', usuario);
    homePage.irParaCadastrarUsuarios();
    cy.intercept('POST', '**/usuarios').as('postUsuario');
    usuariosPage.cadastrarUsuario({ ...usuario, administrador: false });
    cy.wait('@postUsuario').its('response.statusCode').should('eq', 201);
});


When('cadastro um novo usuário administrador com dados dinâmicos', () => {
    const usuario = DataFactory.usuario({ administrador: 'true' });
    Cypress.env('usuarioCadastrado', usuario);
    homePage.irParaCadastrarUsuarios();
    cy.intercept('POST', '**/usuarios').as('postUsuarioAdmin');
    usuariosPage.cadastrarUsuario({ ...usuario, administrador: true });
    cy.wait('@postUsuarioAdmin').its('response.statusCode').should('eq', 201);
});

Then('devo encontrar o usuário recém-cadastrado na listagem', () => {
    const usuario = Cypress.env('usuarioCadastrado');
    expect(usuario, 'usuário recém-cadastrado').to.exist;
    homePage.irParaListarUsuarios();
    usuariosPage.validarUsuarioNaLista(usuario.email);
});


Given('existe pelo menos um usuário previamente cadastrado', () => {
    const usuario = DataFactory.usuario({ administrador: 'false' });
    Cypress.env('usuarioParaListagem', usuario);
    ApiClient.criarUsuario(usuario).then((res) => {
        expect(res.status).to.eq(201);
        expect(res.body).to.have.property('_id');
    });
});


When('acesso a listagem de usuários', () => {
    homePage.irParaListarUsuarios();
});


Then('devo visualizar o usuário previamente cadastrado na listagem', () => {
    const usuario = Cypress.env('usuarioParaListagem');
    expect(usuario, 'usuário criado para listagem').to.exist;
    usuariosPage.validarUsuarioNaLista(usuario.email);
});


When('cadastro um novo produto com dados dinâmicos', () => {
    const produto = DataFactory.produto();
    Cypress.env('produtoCadastrado', produto);
    homePage.irParaCadastrarProdutos();
    cy.intercept('POST', '**/produtos').as('postProduto');
    produtosPage.cadastrarProduto(produto);
    cy.wait('@postProduto').its('response.statusCode').should('eq', 201);
});

Then('devo encontrar o produto recém-cadastrado na listagem', () => {
    const produto = Cypress.env('produtoCadastrado');
    expect(produto, 'produto recém-cadastrado').to.exist;
    homePage.irParaListarProdutos();
    produtosPage.validarProdutoNaLista(produto.nome);
});


Given('existe um usuário cadastrado com e-mail conhecido', () => {
    const usuarioBase = DataFactory.usuario({ administrador: 'false' });
    Cypress.env('emailDuplicado', usuarioBase.email);
    ApiClient.criarUsuario(usuarioBase).then((res) => {
        expect(res.status).to.eq(201);
    });
});


When('tento cadastrar um usuário com o mesmo e-mail existente', () => {
    const emailDuplicado = Cypress.env('emailDuplicado');
    const usuarioDuplicado = DataFactory.usuario({ administrador: 'false' });
    usuarioDuplicado.email = emailDuplicado;
    homePage.irParaCadastrarUsuarios();
    cy.intercept('POST', '**/usuarios').as('postUsuarioDuplicado');
    usuariosPage.cadastrarUsuario({ ...usuarioDuplicado, administrador: false });
    cy.wait('@postUsuarioDuplicado').its('response.statusCode').should('eq', 400);
});


Then('devo visualizar mensagem de erro de e-mail já utilizado', () => {
    usuariosPage.validarMensagemErroEmailDuplicado();
});