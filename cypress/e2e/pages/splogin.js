export function setupLocalStorage() {
    before(() => {
        cy.clearLocalStorageSnapshot();
    });
    
    beforeEach(() => {
        cy.restoreLocalStorage();
        cy.visit("https://spoon-admin.x-studio.io/");
    });
    
    afterEach(() => {
        cy.saveLocalStorage();
    });
}