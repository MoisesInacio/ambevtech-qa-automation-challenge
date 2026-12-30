export const DataFactory = {

    usuario({ administrador = 'false' } = {}) {
        const now = Date.now();
        return {
            nome: `QA User ${now}`,
            email: `qa.user.${now}@mail.com`,
            password: 'teste123',
            administrador,
        };
    },

    produto() {
        const now = Date.now();
        return {
            nome: `Produto QA ${now}`,
            preco: 99,
            descricao: `Descrição produto QA ${now}`,
            quantidade: 10,
        };
    },
    
    adminFixo() {
        return {
            email: 'admin@qa.com',
            password: 'teste123',
            nome: 'Admin QA',
            administrador: 'true',
        };
    },
};