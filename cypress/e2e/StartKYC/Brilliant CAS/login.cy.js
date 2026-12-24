
describe('Staff Login Flow', () => {

    beforeEach(() => {
        cy.visit(Cypress.env('baseUrl'))
    })

    it('should login successfully', () => {

        cy.get('input[placeholder="Username or Email"]')
          .type(Cypress.env('username'))

        cy.get('input[placeholder="Password"]')
          .type(Cypress.env('password'), { log: false })

        cy.get('button[type="submit"]').click()

    })

})