export function usuarioFactory({ administrador = 'false' } = {}) {

    const uid = `${Date.now()}-${Cypress._.random(1000, 9999)}`;



    return {

        nome: `QA Usuario ${uid}`,

        email: `qa.usuario.${uid}@mail.com`,

        password: 'Teste@123',

        administrador,

    };

}