
Cypress.Commands.add('login', (username, password) => {
    cy.visit(Cypress.env('baseUrl'))

    cy.get('input[placeholder="Username or Email"]').type(username)

    cy.get('input[placeholder="Password"]')
      .type(password, { log: false })

    cy.get('button[type="submit"]').click()
})