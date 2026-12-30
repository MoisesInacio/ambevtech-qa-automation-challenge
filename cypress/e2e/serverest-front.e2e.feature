@e2e @serverest @front

Feature: Gestão de usuários e produtos no ServeRest Front

Background:
  Given que acesso a página de login do ServeRest Front

@login @admin
Scenario: Login como administrador
Given realizo login com credenciais de administrador válidas
Then devo ser redirecionado para a área administrativa
And devo visualizar a opção de cadastrar usuários

@usuarios @cadastro
Scenario: Cadastrar usuário comum
Given que estou autenticado como administrador
When cadastro um novo usuário comum com dados dinâmicos
Then devo encontrar o usuário recém-cadastrado na listagem

@usuarios @cadastro @admin
Scenario: Cadastrar usuário administrador
Given que estou autenticado como administrador
When cadastro um novo usuário administrador com dados dinâmicos
Then devo encontrar o usuário recém-cadastrado na listagem

@usuarios @listagem
Scenario: Listar usuários
Given que estou autenticado como administrador
And existe pelo menos um usuário previamente cadastrado
When acesso a listagem de usuários
Then devo visualizar o usuário previamente cadastrado na listagem

@produtos @cadastro
Scenario: Cadastrar produtos
Given que estou autenticado como administrador
When cadastro um novo produto com dados dinâmicos
Then devo encontrar o produto recém-cadastrado na listagem

@negativo @usuarios
Scenario: Tentar cadastrar usuário com e-mail duplicado
Given que estou autenticado como administrador
And existe um usuário cadastrado com e-mail conhecido
When tento cadastrar um usuário com o mesmo e-mail existente
Then devo visualizar mensagem de erro de e-mail já utilizado