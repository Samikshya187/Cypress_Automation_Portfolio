describe('deposit fund', ()=>{
before(()=>
cy.login(
    Cypress.env('username'),
    Cypress.env('password')
)
)

it('verifu if funds can be deposited', ()=>{
    cy.contains('Funds').click();
    cy.wait(2000);

    cy.contains('Record Deposit').click();
   

})

})