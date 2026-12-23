# Banco de dados - ControlMed

A minha parte no trabalho foi a criação da estrutura do banco de dados utilizando PostgreSQL. A ideia foi organizar as informações que o sistema precisa armazenar, mantendo a estrutura simples e de acordo com as classes que já existem no projeto.

## Como foi desenvolvido

A partir das classes Usuario, Medicamento, Familiar e Historico do ControlMed, organizei o banco em quatro tabelas:

- **usuarios:** armazena os dados cadastrais dos usuários e familiares.
- **medicamentos:** armazena os medicamentos, suas dosagens, horários, validade e estoque.
- **historicos:** registra o histórico de uso dos medicamentos.
- **familiares:** relaciona os familiares com os usuários que eles acompanham.

Utilizei chaves primárias (PRIMARY KEY) para identificar cada registro e chaves estrangeiras (FOREIGN KEY) para relacionar as tabelas. Também foram definidos os tipos de dados de cada campo e algumas restrições, como não permitir estoque negativo ou e-mails duplicados.

Durante o desenvolvimento, utilizei o ChatGPT para tirar dúvidas sobre PostgreSQL, os relacionamentos entre as tabelas e auxiliar na elaboração do código SQL.

## Como executar

1. Abra o pgAdmin e conecte-se ao PostgreSQL.
2. Crie um banco de dados com o nome `controlmed`.
3. Abra o Query Tool desse banco.
4. Abra o arquivo `controlmed.sql` e execute o código.

O arquivo contém a estrutura inicial do banco de dados. A integração com o sistema e os testes no PostgreSQL ainda precisam ser realizados. A senha deverá ser armazenada como hash, gerado pelo backend, e não em texto puro.
