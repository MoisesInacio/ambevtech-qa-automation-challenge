export function produtoFactory() {

    const uid = `${Date.now()}-${Cypress._.random(1000, 9999)}`;



    return {

        nome: `Produto QA ${uid}`,

        preco: 100,

        descricao: `Descricao ${uid}`,

        quantidade: 5,

    };

}