import { Given, When, Then, Before, After } from '@badeball/cypress-cucumber-preprocessor';
import { usuariosApi } from '../../api/endpoints/usuarios.api';
import { loginApi } from '../../api/endpoints/login.api';
import { produtosApi } from '../../api/endpoints/produtos.api';
import { carrinhosApi } from '../../api/endpoints/carrinhos.api';
import { usuarioFactory } from '../../api/factories/usuario.factory';
import { produtoFactory } from '../../api/factories/produtos.factory';
import { carrinhoFactory } from '../../api/factories/carrinho.factor';
import { validateSchema } from '../../api/validators/schema.validator';


let ctx = {};


Before(() => {

    ctx = {
        response: null,
        usuario: null,
        usuarioAdmin: null,
        token: null,
        produto: null,
        produtoId: null,
        createdUsers: [],
        createdProducts: [],

    };

});



After(() => {

    if (ctx.createdProducts.length && ctx.token) {

        ctx.createdProducts.forEach((id) => {

            produtosApi.excluir(id, ctx.token);

        });

    }



    if (ctx.createdUsers.length) {

        ctx.createdUsers.reverse().forEach((id) => {

            usuariosApi.excluir(id);

        });

    }

});



Given('que o ambiente da API ServeRest está disponível', () => {

    usuariosApi.listar().then((res) => {

        expect(res.status).to.eq(200);

    });

});



Given('que existe um usuário previamente cadastrado', () => {

    ctx.usuario = usuarioFactory();

    usuariosApi.cadastrar(ctx.usuario).then((res) => {

        expect(res.status).to.eq(201);

        ctx.createdUsers.push(res.body._id);

    });

});



Given('que existe um usuário administrador autenticado', () => {

    ctx.usuarioAdmin = usuarioFactory({ administrador: 'true' });



    usuariosApi.cadastrar(ctx.usuarioAdmin).then((res) => {

        expect(res.status).to.eq(201);

        ctx.createdUsers.push(res.body._id);

    });



    loginApi.autenticar({

        email: ctx.usuarioAdmin.email,

        password: ctx.usuarioAdmin.password,

    }).then((res) => {

        expect(res.status).to.eq(200);

        ctx.token = res.body.authorization;

    });

});



Given('que exista ao menos um produto cadastrado', () => {

    ctx.produto = produtoFactory();

    produtosApi.cadastrar(ctx.produto, ctx.token).then((res) => {

        expect(res.status).to.eq(201);

        ctx.produtoId = res.body._id;

        ctx.createdProducts.push(ctx.produtoId);

    });

});



Given('que existe um usuário cliente autenticado', () => {

    ctx.usuario = usuarioFactory({ administrador: 'false' });



    usuariosApi.cadastrar(ctx.usuario).then((res) => {

        expect(res.status).to.eq(201);

        ctx.createdUsers.push(res.body._id);

    });



    loginApi.autenticar({

        email: ctx.usuario.email,

        password: ctx.usuario.password,

    }).then((res) => {

        expect(res.status).to.eq(200);

        ctx.token = res.body.authorization;

    });

});



Given('que exista ao menos um produto cadastrado para carrinho', () => {

    if (!ctx.token) throw new Error('Token não encontrado para criação de produto no contexto');



    ctx.produto = produtoFactory();

    produtosApi.cadastrar(ctx.produto, ctx.token).then((res) => {

        if (res.status !== 201) {

            throw new Error(`Não foi possível criar produto para carrinho. Status: ${res.status}`);

        }

        ctx.produtoId = res.body._id;

        ctx.createdProducts.push(ctx.produtoId);

    });

});



Given('que o usuário já possua um carrinho cadastrado', () => {

    const payload = carrinhoFactory(ctx.produtoId, 1);

    carrinhosApi.cadastrar(payload, ctx.token).then((res) => {

        expect(res.status).to.eq(201);

    });

});



Given('que o usuário tenha um carrinho ativo', () => {

    const payload = carrinhoFactory(ctx.produtoId, 1);

    carrinhosApi.cadastrar(payload, ctx.token).then((res) => {

        expect(res.status).to.eq(201);

    });

});



When('eu cadastrar um novo usuário válido', () => {

    ctx.usuario = usuarioFactory();

    usuariosApi.cadastrar(ctx.usuario).then((res) => {

        ctx.response = res;

        if (res.status === 201) ctx.createdUsers.push(res.body._id);

    });

});



When('eu tentar cadastrar outro usuário com o mesmo e-mail', () => {

    const duplicado = usuarioFactory();

    duplicado.email = ctx.usuario.email;



    usuariosApi.cadastrar(duplicado).then((res) => {

        ctx.response = res;

    });

});



When('eu realizar login com credenciais válidas', () => {

    loginApi.autenticar({

        email: ctx.usuario.email,

        password: ctx.usuario.password,

    }).then((res) => {

        ctx.response = res;

    });

});



When('eu realizar login com senha inválida', () => {

    loginApi.autenticar({

        email: ctx.usuario.email,

        password: 'SenhaInvalida@123',

    }).then((res) => {

        ctx.response = res;

    });

});



When('eu cadastrar um novo produto válido', () => {

    ctx.produto = produtoFactory();

    produtosApi.cadastrar(ctx.produto, ctx.token).then((res) => {

        ctx.response = res;

        if (res.status === 201) {

            ctx.produtoId = res.body._id;

            ctx.createdProducts.push(ctx.produtoId);

        }

    });

});



When('eu tentar cadastrar um produto sem token', () => {

    ctx.produto = produtoFactory();

    produtosApi.cadastrar(ctx.produto).then((res) => {

        ctx.response = res;

    });

});



When('eu listar os produtos', () => {

    produtosApi.listar().then((res) => {

        ctx.response = res;

    });

});



When('eu cadastrar um carrinho com produto válido', () => {

    const payload = carrinhoFactory(ctx.produtoId, 1);

    carrinhosApi.cadastrar(payload, ctx.token).then((res) => {

        ctx.response = res;

    });

});



When('eu tentar cadastrar um novo carrinho para o mesmo usuário', () => {

    const payload = carrinhoFactory(ctx.produtoId, 1);

    carrinhosApi.cadastrar(payload, ctx.token).then((res) => {

        ctx.response = res;

    });

});



When('eu concluir a compra removendo o carrinho', () => {

    carrinhosApi.concluirCompra(ctx.token).then((res) => {

        ctx.response = res;

    });

});



Then('o status code da resposta deve ser {int}', (status) => {

    expect(ctx.response.status).to.eq(status);

});



Then('a mensagem da resposta deve ser {string}', (mensagem) => {

    expect(ctx.response.body.message).to.eq(mensagem);

});



Then('a resposta deve conter o campo {string}', (campo) => {

    expect(ctx.response.body).to.have.property(campo);

    expect(ctx.response.body[campo]).to.not.be.empty;

});



Then('a resposta de login deve conter o campo {string}', (campo) => {

    expect(ctx.response.body).to.have.property(campo);

    expect(ctx.response.body[campo]).to.be.a('string').and.not.be.empty;



    cy.fixture('schemas/login/post-login-response.schema.json').then((schema) => {

        validateSchema(schema, ctx.response.body);

    });

});



Then('a resposta deve conter uma lista de produtos', () => {

    expect(ctx.response.body).to.have.property('produtos');

    expect(ctx.response.body.produtos).to.be.an('array');

    expect(ctx.response.body.produtos.length).to.be.greaterThan(0);



    cy.fixture('schemas/produtos/get-produtos-response.schema.json').then((schema) => {

        ctx.response.body.produtos.forEach((item) => validateSchema(schema, item));

    });

});