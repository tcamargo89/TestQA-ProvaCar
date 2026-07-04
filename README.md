# ProvaCar Test QA

Este projeto contém testes automatizados para a aplicação ProvaCar utilizando Cypress.

## Melhorias para serem Implementadas

1. **Campo "Ano Início"**: Validação para aceitar apenas 4 dígitos numéricos.
2. **Campo "Ano Fim"**: Validação para aceitar apenas 4 dígitos numéricos.
3. **Campo "Cilindradas"**: Aceita entrada números.
4. **Campo "Cavalo"**: Aceita entrada números.
5. **Campo "Família"**:
   - Inicialmente desabilitado (não clicável).
   - Habilitado apenas após o usuário selecionar um fabricante.
   - Depois de selecionar o fabricante, o campo "Família" torna-se clicável e apresenta opções para seleção.

## Instalação

1. Clone este repositório:
   ```bash
   git clone <URL_DO_REPOSITORIO>
   ```
2. Acesse o diretório do projeto:
   ```bash
   cd provacar-test-qa
   ```
3. Instale as dependências:
   ```bash
   npm install
   ```

## Executando os Testes

Para executar os testes Cypress em modo aberto:

```bash
npx cypress open
```

Para executar os testes em modo headless (modo terminal):

```bash
npx cypress run
```

## Estrutura do Projeto

- `cypress/e2e`: Contém os arquivos de teste (specs).
- `cypress/support`: Contém comandos customizados e configurações de suporte.
- `cypress.config.js`: Configuração do Cypress.
- `package.json`: Dependências e scripts do projeto.
- `package-lock.json`: Versões travadas das dependências.

## Tecnologias Utilizadas

- [Cypress](https://www.cypress.io/) - Framework de testes end-to-end
- JavaScript
- Node.js
