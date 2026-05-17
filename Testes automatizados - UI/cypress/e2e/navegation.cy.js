describe('navegação entre páginas', () => {
    it('Navegar Para a pagina About', () => {
    cy.visit('https://www.saucedemo.com/')
    cy.get('#user-name').type('standard_user')
    cy.get('#password').type('secret_sauce')
    cy.get('#login-button').click()
    cy.get('#react-burger-menu-btn').click()
    cy.get('[data-test="about-sidebar-link"]').click()
    })

    it('Navegar Para a pagina Logout', () => {
    cy.visit('https://www.saucedemo.com/')
    cy.get('#user-name').type('standard_user')
    cy.get('#password').type('secret_sauce')
    cy.get('#login-button').click()
    cy.get('#react-burger-menu-btn').click()
    cy.get('[data-test="logout-sidebar-link"]').click()
    cy.get('[data-test="login-button"]').and('contain', 'Login')
    })

    it('Navegar para a página Reset App Store', () => {
    cy.visit('https://www.saucedemo.com/')
    cy.get('#user-name').type('standard_user')
    cy.get('#password').type('secret_sauce')
    cy.get('#login-button').click()
    cy.get('[data-test="item-4-title-link"]').click()
    cy.get('.inventory_details_name').should('be.visible').and('contain', 'Sauce Labs Backpack')
    cy.get('[data-test="add-to-cart"]').click()
    cy.get('[data-test="remove"]').should('be.visible').and('contain', 'Remove')
    cy.get('[data-test="back-to-products"]').click()
    cy.get('#react-burger-menu-btn').click()
    cy.get('[data-test="reset-sidebar-link"]').click()
    cy.get('[data-test="remove-sauce-labs-backpack"]').should('not.exist') //feito para dar errado, afinal é um Bug
    })
})