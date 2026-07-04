describe("Editar Modelo", () => {
  it("passes", () => {
    cy.visit("https://provaqa.fandi.com.br/");
    cy.get(".btn").click();
    cy.get(".filter-title").contains("Filtrar Modelos");
    cy.get(":nth-child(2) > .td-action > .primary > .fa").click();
    cy.get(":nth-child(6) > :nth-child(2) > .form-group > .form-control")
      .clear()
      .type("200");
    cy.get("#btnSalvar").click();
    cy.get(".toast");
  });
});
