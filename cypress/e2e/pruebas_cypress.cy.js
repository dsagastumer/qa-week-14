describe('Pruebas E2E en Example Cypress', () => {
  it('Valida el título de la página', () => {
    cy.visit('https://example.cypress.io/')
    cy.contains('Kitchen Sink')
  })

  it('Navega a la sección Commands y valida contenido', () => {
    cy.visit('https://example.cypress.io/')
    cy.contains('Commands').click()
    cy.contains('Traversal') // o cy.contains('children')
  })
})