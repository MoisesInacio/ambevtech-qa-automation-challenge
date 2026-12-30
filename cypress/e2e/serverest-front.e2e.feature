# language: pt

@e2e @serverest @front
Funcionalidade: Gestão de usuários e produtos no ServeRest Front

Contexto:
  Dado que acesso a página de login do ServeRest Front

@login @admin
Cenário: Login como administrador
Quando realizo login com credenciais de administrador válidas
Então devo ser redirecionado para a área administrativa
E devo visualizar a opção de cadastrar usuários

@usuarios @cadastro
Cenário: Cadastrar usuário comum
Dado que estou autenticado como administrador
Quando cadastro um novo usuário comum com dados dinâmicos
Então devo encontrar o usuário recém-cadastrado na listagem

@usuarios @cadastro @admin
Cenário: Cadastrar usuário administrador
Dado que estou autenticado como administrador
Quando cadastro um novo usuário administrador com dados dinâmicos
Então devo encontrar o usuário recém-cadastrado na listagem

@usuarios @listagem
Cenário: Listar usuários
Dado que estou autenticado como administrador
E existe pelo menos um usuário previamente cadastrado
Quando acesso a listagem de usuários
Então devo visualizar o usuário previamente cadastrado na listagem

@produtos @cadastro
Cenário: Cadastrar produtos
Dado que estou autenticado como administrador
Quando cadastro um novo produto com dados dinâmicos
Então devo encontrar o produto recém-cadastrado na listagem

@negativo @usuarios
Cenário: Tentar cadastrar usuário com e-mail duplicado
Dado que estou autenticado como administrador
E existe um usuário cadastrado com e-mail conhecido
Quando tento cadastrar um usuário com o mesmo e-mail existente
Então devo visualizar mensagem de erro de e-mail já utilizado