describe("Cadastro", () => {
  it("passes", () => {
    /*aqui nao tem mistério, automação realizando os cliques do que eu quero automatizar e validando o resultado*/
    cy.visit("https://provaqa.fandi.com.br/");
    cy.get(".btn").click();
    cy.get(".filter-title").contains("Filtrar Modelos");
    cy.get("#botaoNovoVeiculo").click();
    cy.get("#novoFabricante").select("BMW");
    cy.get(
      "#divIncluindoNovoModelo > :nth-child(3) > :nth-child(1) > .form-group > .form-control",
    ).type("00123456");
    cy.get(
      "#divIncluindoNovoModelo > :nth-child(3) > :nth-child(2) > .form-group > .form-control",
    ).type("BMW 2024");
    cy.get(
      ":nth-child(4) > :nth-child(1) > .form-group > .form-control",
    ).select("Gasolina");
    cy.get(":nth-child(4) > :nth-child(2) > .form-group > .form-control").type(
      "1",
    );
    cy.get(":nth-child(5) > :nth-child(1) > .form-group > .form-control").type(
      "2000",
    );
    cy.get(":nth-child(5) > :nth-child(2) > .form-group > .form-control").type(
      "2015",
    );
    cy.get(":nth-child(6) > :nth-child(1) > .form-group > .form-control").type(
      "40",
    );
    cy.get(":nth-child(6) > :nth-child(2) > .form-group > .form-control").type(
      "1",
    );
    cy.get("#novaFamilia").select("120I");
    cy.get("#btnSalvar").click();
    cy.get(".toast");
    /*as melhorias coloquei no readme, nao faz sentido o campo familia só carregar as opcoes após  o campo fabricante ser escolhido, ou deixa o campo familia inclicavel ou deixa o campo fabricante vir primeiro com o campo familia inclicavel*/
  });
});
