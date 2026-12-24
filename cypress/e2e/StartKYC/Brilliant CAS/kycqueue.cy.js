describe('pull the kyc from queue', () => {
before(()=>
 cy.login(
    Cypress.env('username'),
    Cypress.env('password')
)
)

it('verify if the kyc can be pulled', () =>{
    cy.contains('KYC Queue').click();
    cy.contains('button', /^Pull$/)
  .first()
  .click();
cy.wait(2000);
  cy.contains('Confirm Pull').click();
})

})