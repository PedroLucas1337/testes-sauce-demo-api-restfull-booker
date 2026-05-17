describe('Testes de filtros', () => {
  it('Ordenar produtos por nome (Z-A)', () => {
    cy.visit('https://www.saucedemo.com/')
    cy.get('#user-name').type('standard_user')
    cy.get('#password').type('secret_sauce')
    cy.get('#login-button').click()
    cy.get('[data-test="product-sort-container"]').select('Name (Z to A)')
    cy.get('[data-test="item-3-title-link"] > [data-test="inventory-item-name"]').should('be.visible').and('contain', 'Test.allTheThings() T-Shirt (Red)')
    })

    it('Ordenar produtos por nome (A-Z)', () => {
    cy.visit('https://www.saucedemo.com/')
    cy.get('#user-name').type('standard_user')
    cy.get('#password').type('secret_sauce')
    cy.get('#login-button').click()
    cy.get('[data-test="product-sort-container"]').select('Name (A to Z)')
    cy.get('[data-test="item-4-title-link"] > [data-test="inventory-item-name"]').should('be.visible').and('contain', 'Sauce Labs Backpack')
    })

    it('Ordenar produtos por preco (menor para o maior)', () => {
    cy.visit('https://www.saucedemo.com/')
    cy.get('#user-name').type('standard_user')
    cy.get('#password').type('secret_sauce')
    cy.get('#login-button').click()
    cy.get('[data-test="product-sort-container"]').select('Price (low to high)')
    cy.get('[data-test="item-2-title-link"] > [data-test="inventory-item-name"]').should('be.visible').and('contain', 'Sauce Labs Onesie')
    })

    it.only('Ordenar produtos por preco (maior para o menor)', () => {
    cy.visit('https://www.saucedemo.com/')
    cy.get('#user-name').type('standard_user')
    cy.get('#password').type('secret_sauce')
    cy.get('#login-button').click()
    cy.get('[data-test="product-sort-container"]').select('Price (high to low)')
    cy.get('[data-test="item-5-title-link"] > [data-test="inventory-item-name"]').should('be.visible').and('contain', 'Sauce Labs Fleece Jacket')
    })
})