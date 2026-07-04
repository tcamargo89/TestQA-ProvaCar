describe("Filtro unitário", () => {
  it("passes", () => {
    cy.visit("https://provaqa.fandi.com.br/");
    cy.get(".btn").click();
    cy.get(".filter-title").contains("Filtrar Modelos");
    cy.get(
      ".filter > :nth-child(2) > :nth-child(1) > .form-group > .form-control",
    ).select("AUTOMOVEL");
    cy.get(
      ".filter > :nth-child(2) > :nth-child(2) > .form-group > .form-control",
    ).select("BMW");
  });
});

describe("Filtro Total", () => {
  it("passes", () => {
    cy.visit("https://provaqa.fandi.com.br/");
    cy.get(".btn").click();
    cy.get(".filter-title").contains("Filtrar Modelos");
    cy.get(
      ".filter > :nth-child(2) > :nth-child(1) > .form-group > .form-control",
    ).select("AUTOMOVEL");
    cy.get(
      ".filter > :nth-child(2) > :nth-child(2) > .form-group > .form-control",
    ).select("BMW");
    cy.get(":nth-child(4) > .form-group > .form-control").type("00610309");
  });
});
