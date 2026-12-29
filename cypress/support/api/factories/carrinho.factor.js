export function carrinhoFactory(produtoId, quantidade = 1) {

    return {

        produtos: [

            {

                idProduto: produtoId,

                quantidade,

            },

        ],

    };

}