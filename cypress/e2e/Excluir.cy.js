describe("Exclusão", () => {
  it("passes", () => {
    cy.visit("https://provaqa.fandi.com.br/");
    cy.get(".btn").click();
    cy.get(".filter-title").contains("Filtrar Modelos");
    cy.get(":nth-child(1) > .td-action > .danger").click();
  });
});
