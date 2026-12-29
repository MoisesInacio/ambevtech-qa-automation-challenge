@api @serverest

Feature: API ServeRest - cobertura E2E de contratos e regras de negócio

    Como QA automatizador
    Quero validar os principais fluxos da API ServeRest
    Para garantir comportamento correto em cenários positivos e negativos


    Background:
        Given que o ambiente da API ServeRest está disponível

        @usuarios @positivo
        Scenario: Cadastrar usuário com sucesso
        When eu cadastrar um novo usuário válido
        Then o status code da resposta deve ser 201
        And a mensagem da resposta deve ser "Cadastro realizado com sucesso"
        And a resposta deve conter o campo "_id"

        @usuarios @negativo
        Scenario: Impedir cadastro de usuário com e-mail duplicado
        Given que existe um usuário previamente cadastrado
        When eu tentar cadastrar outro usuário com o mesmo e-mail
        Then o status code da resposta deve ser 400
        And a mensagem da resposta deve ser "Este email já está sendo usado"

        @login @positivo
        Scenario: Realizar login com credenciais válidas
        Given que existe um usuário previamente cadastrado
        When eu realizar login com credenciais válidas
        Then o status code da resposta deve ser 200
        And a resposta de login deve conter o campo "authorization"

        @login @negativo
        Scenario: Impedir login com senha inválida
        Given que existe um usuário previamente cadastrado
        When eu realizar login com senha inválida
        Then o status code da resposta deve ser 401
        And a mensagem da resposta deve ser "Email e/ou senha inválidos"

        @produtos @positivo
        Scenario: Cadastrar produto com token de administrador
        Given que existe um usuário administrador autenticado
        When eu cadastrar um novo produto válido
        Then o status code da resposta deve ser 201
        And a mensagem da resposta deve ser "Cadastro realizado com sucesso"
        And a resposta deve conter o campo "_id"

        @produtos @negativo
        Scenario: Impedir cadastro de produto sem token
        When eu tentar cadastrar um produto sem token
        Then o status code da resposta deve ser 401
        And a mensagem da resposta deve ser "Token de acesso ausente, inválido, expirado ou usuário do token não existe mais"

        @produtos @positivo
        Scenario: Listar produtos com sucesso
        Given que existe um usuário administrador autenticado
        And que exista ao menos um produto cadastrado
        When eu listar os produtos
        Then o status code da resposta deve ser 200
        And a resposta deve conter uma lista de produtos

        @carrinhos @positivo
        Scenario: Cadastrar carrinho com sucesso
        Given que existe um usuário cliente autenticado
        And que exista ao menos um produto cadastrado para carrinho
        When eu cadastrar um carrinho com produto válido
        Then o status code da resposta deve ser 201
        And a mensagem da resposta deve ser "Cadastro realizado com sucesso"

        @carrinhos @negativo
        Scenario: Impedir cadastro de carrinho para usuário já com carrinho
        Given que existe um usuário cliente autenticado
        And que exista ao menos um produto cadastrado para carrinho
        And que o usuário já possua um carrinho cadastrado
        When eu tentar cadastrar um novo carrinho para o mesmo usuário
        Then o status code da resposta deve ser 400
        And a mensagem da resposta deve ser "Não é permitido ter mais de 1 carrinho"


        @carrinhos @positivo
        Scenario: Concluir compra e remover carrinho
        Given que existe um usuário cliente autenticado
        And que exista ao menos um produto cadastrado para carrinho
        And que o usuário tenha um carrinho ativo
        When eu concluir a compra removendo o carrinho
        Then o status code da resposta deve ser 200
        And a mensagem da resposta deve ser "Registro excluído com sucesso"