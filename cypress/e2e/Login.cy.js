describe("Login", () => {
  it("passes", () => {
    cy.visit("https://provaqa.fandi.com.br/");
    cy.get(".btn").click();
    cy.get(".filter-title").contains("Filtrar Modelos");
  });
});
