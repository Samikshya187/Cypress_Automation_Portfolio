describe('start your kyc', () => {
beforeEach(() => 
      cy.visit(Cypress.env('baseUrl'))
  )

it('verify that the client can start the kyc process smoothly', ()=> {
    cy.contains('Start Your KYC')
    .should('be.visible')
    .click();

    cy.wait(2000);

cy.contains('Demat + MeroShare').click()
cy.get('div.css-1x93rnb').click();

cy.get('button[type="button"]').click();

function generateRandomMobile() {
    return '98' + Math.floor(10000000 + Math.random() * 90000000);
}

function generateRandomEmail() {
    return `user${Date.now()}@yopmail.com`;
}

const mobile = generateRandomMobile();
const email = generateRandomEmail();

cy.get('input[name="mobile"]').type(mobile);
cy.get('input[type="email"]').type(email);
cy.get('select[id="field-:r2:"]')
.select(2);
cy.get('button[type="submit"]').click();

cy.get('input[aria-label="Please enter your pin code"]')
  .each(($input, index) => {
    cy.wrap($input).type('111111'[index]);
  });


  //personal info

  cy.get('input[placeholder="First Name"]')
  .first()
  .type ("Samikshya");
  cy.get('input[placeholder="Last Name"]') 
  .eq(0)
  .type ("Duwadi");
  cy.get('input[name="firstNameNepali"]') 
  .eq(0)
  .type ("समिक्षा");
  cy.get('input[name="lastNameNepali"]') 
  .eq(0)
  .type ("दुवाडी")
cy.get('input[placeholder="DD-MM-YYYY (AD)"]') 
.eq(0)
.type ("08-08-2003");
cy.wait(1000);
cy.get('select[name="gender"]').select(2)
cy.get('input[name="citizenshipNumber"]')
  .type(String(Math.floor(100000 + Math.random() * 900000)));
cy.get('select[name="citizenshipIssueDistrict"]').select(4)
cy.get('input[placeholder="DD-MM-YYYY (BS)"]')
.eq(0)
.type("01-01-2077");
cy.get('input[name="nationalIdNo"]')
  .type(String(Math.floor(100000 + Math.random() * 900000)));
cy.get('input[name="nationalIdIssuingAuthority"]').type("District administrative office")
cy.get('input[placeholder="DD-MM-YYYY (BS)"]')
.eq(1)
.type("01-01-2077");
cy.get('input[name="grandfatherFirstName"]').type("Dib prasad")
cy.get('input[name="grandfatherLastName"]').type("Duwadi")
cy.get('input[name="grandfatherFirstNameNepali"]').type("दिब प्रासद")
cy.get('input[name="grandfatherLastNameNepali"]').type("दुवाडी")
cy.get('input[name="fatherFirstName"]').type("Gokarna")
cy.get('input[name="fatherLastName"]').type("Duwadi")
cy.get('input[name="fatherFirstNameNepali"]').type("गोकर्न")
cy.get('input[name="fatherLastNameNepali"]').type("दुवाडी")
cy.get('input[name="motherFirstName"]').type("Saraswati")
cy.get('input[name="motherLastName"]').type("Duwadi")
cy.get('input[name="motherFirstNameNepali"]').type("सरस्वति")
cy.get('input[name="motherLastNameNepali"]').type("दुवाडी")
cy.get('select[name="maritalStatus"]').select(1)
cy.get('button[type="submit"]').click();



//address info

cy.get('select[name="permProvince"]').select(1)
cy.get('select[name="permDistrict"]').select(1)
cy.get('select[name="permMunicipality"]').select(1)
cy.get('input[name="permWardNo"]').type("2")
cy.get('input[name="permTole"]').type("Buddhanagar")
cy.get('input[name="permMobile"]').type("9876546372")
cy.get('input[type="email"]').type("sami@yopmail.com")
cy.wait(1000);
cy.get('button[type="submit"]').click();



//financial info
cy.get('select[name="occupation"]').select(9)
cy.get('select[name="annualIncomeRange"]').select(1)
cy.get('#react-select-2-input')
  .click()
  .type('Salary/Wages')
  .type('{enter}');

cy.get('#react-select-3-input')
  .click()
  .type('Salary/Wages')
    .type('{enter}');


cy.get('#react-select-4-input')
  .click()
  .type('Salary/Wages')
    .type('{enter}');


cy.get('select[name="expectedMonthlyTxVolume"]').select(1)
cy.get('select[name="expectedTxFrequency"').select(1)

cy.get('#react-select-5-input')
  .click()
  .type('Capital Gains')
    .type('{enter}');

cy.wait(1000);
cy.get('button[type="submit"]').click();


//bank info

cy.get('#react-select-6-input')
  .click()
  .type('Nabil bank Ltd.')
    .type('{enter}');

    cy.get('#react-select-7-input')
  .click()
  .type('Bafal')
    .type('{enter}');

cy.get('input[name="bankAccountNo"]').type("385737")
cy.get('input[name="bankAccountHolderName"]').type("Samikshya Duwadi")
cy.get('select[name="bankAccountType"]').select(1)
cy.wait(1000);
cy.get('button[type="submit"]').click();


// compliance

cy.get('input[type="checkbox"]').eq(6).check({ force: true });
cy.get('input[type="checkbox"]').eq(7).check({ force: true });
cy.get('input[type="checkbox"]').eq(8).check({ force: true });
cy.get('input[type="checkbox"]').eq(9).check({ force: true });


cy.contains('Click to Review')
.eq(0)
.click();
cy.get('.chakra-modal__body')
  .scrollTo('bottom');

cy.contains('button', 'म स्वीकार गर्दछु')
  .should('be.enabled')
  .click();

cy.contains('Click to Review')
.eq(0)
.click();
cy.get('.chakra-modal__body')
  .scrollTo('bottom');

cy.contains('button', 'म स्वीकार गर्दछु')
  .should('be.enabled')
  .click();

cy.contains('Click to Review')
.eq(0)
.click();
cy.contains('मेरो शेयर सेवा केवल व्यक्तिगत प्रयोजनको लागि मात्र हो । यो सेवा अन्य कसैलाई हस्तान्तरण गरिने छैन ।').click();
cy.contains('ग्राहकले मेरो शेयर सेवासँग सम्बन्धित विद्युतीय कारोबारको लागि दिइएका सुरक्षित गोप्य नाम, पासवर्ड, पिन आदि जानकारीको गोपनीयता कायम गर्नेछ र यी जानकारीहरू कुनै पनि अवस्थामा कसैलाई पनि दिने छैन ।').click();
cy.contains('यदि आफ्नो गोप्य पासवर्ड नम्बर पिन हराएको वा सो को जानकारीहरू कतै कसैको असम्बन्धित व्यक्तिको जानकारीमा आएको थाहा भएमा तुरुन्त आफ्नो निक्षेप सदस्यलाई जानकारी गराई रद्द गराउनु पर्नेछ र परिवर्तन गराउनु पर्नेछ ।').click();
cy.contains('मेरो शेयरमार्फत गरिएका सम्पूर्ण कारोबारको जिम्मेवारी ग्राहक स्वयंको हुनेछ ।').click();
cy.contains('मेरो शेयरको प्रयोग सधैं सिडिएससीको प्रचलित नियम र विनियमको अधीनमा रहनेछ ।').click();
cy.contains('प्राविधिक कारणले सेवा अवरुद्ध हुन गई ग्राहकलाई हुन गएको असुविधा, क्षति वा हानी नोक्सानीको लागि निक्षेप सदस्य/सिडिएससी कुनै पनि किसिमको जिम्मेवार हुने छैन ।').click();
cy.contains('यो निवेदनमा निक्षेप सदस्य/सिडिएससीको स्वीकृत आवश्यक पर्नेछ । निक्षेप सदस्य/सिडिएससीसँग कुनै कारण नखुलाई आफ्नो स्वविवेकमा निवेदन अस्वीकृत गर्ने अधिकार रहनेछ ।').click();
cy.contains('ग्राहकलाई सूचित गरी वा नगरी यो सुविधा नवीकरण गर्ने, रद्द गर्ने वा फिर्ता लिने अधिकार निक्षेप सदस्य/सिडिएससीलाई रहनेछ ।').click();

cy.contains('button', 'म सबै शर्तहरु स्वीकार गर्दछु')
.should('be.enabled')
  .click();
cy.get('button[type="submit"]').click();


// document info

cy.get('input[type="file"]').eq(0).selectFile('cypress/fixtures/download.jpg', {
    force: true
});

cy.wait(1000);

cy.contains('Add back side').should('be.visible');

cy.get('input[type="file"]').eq(0).selectFile('cypress/fixtures/download.jpg', {
    force: true
});

cy.get('input[type="file"]').eq(1).selectFile('cypress/fixtures/download.jpg', {
    force: true
});

cy.get('input[type="file"]').eq(2).selectFile('cypress/fixtures/download.jpg', {
    force: true
});

cy.get('input[type="file"]').eq(3).selectFile('cypress/fixtures/download.jpg', {
    force: true
});

cy.get('input[type="file"]').eq(4).selectFile('cypress/fixtures/download.jpg', {
    force: true
});

cy.get('input[type="file"]').eq(5).selectFile('cypress/fixtures/download.jpg', {
    force: true
});

cy.get('input[type="file"]').eq(6).selectFile('cypress/fixtures/download.jpg', {
    force: true
});

cy.get('input[type="file"]').eq(7).selectFile('cypress/fixtures/download.jpg', {
    force: true
});

cy.get('input[type="file"]').eq(9).selectFile('cypress/fixtures/passport.pdf', {
    force: true
});

cy.wait(1000);

cy.contains('Save & Continue')
.should('be.visible')
.click();


cy.contains('button', 'Offline Verification').click();
cy.contains('button', 'Continue')
.should('be.visible')
.click();

cy.contains('button', 'Submit Application')
.should('be.visible')
.click();


})

})
