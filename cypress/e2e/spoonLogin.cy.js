import { setupLocalStorage } from "./pages/splogin";

describe("template spec", () => {
  setupLocalStorage();
  it("Login", () => {
    cy.get('[name="email"]').clear();
    cy.get('[name="email"]').type("admin@itobuz.com");
    cy.get('[name="password"]').type("Admin@1234{enter}");
    cy.get('[value="Submit"]').click({ force: true });
    cy.wait(2000);
  });
  it("events", () => {
    cy.get(".popup-form h1").should("contain.text", "Bite Guru");
    cy.get('[href="/food-items?page=1"]').click();
    cy.wait(2000);
  });

  it("events", () => {
    cy.get('[href="/current-orders?page=1&status=All"]').click();
    cy.get("div.flex.items-center.justify-between > h3").should(
      "contain.text",
      "All Orders (Bite Guru)"
    );
  });
});
