describe('Tela de Login', () => {
  it('Login com campos vazios', () => {
    cy.visit('https://www.saucedemo.com/')
    cy.get('#login-button').click()
    cy.get('[data-test="error"]').should('be.visible').and('contain', 'Epic sadface: Username is required')
  })


  it('Login com usuário invalido', () => {
    cy.visit('https://www.saucedemo.com/')
    cy.get('#user-name').type('tester')
    cy.get('#password').type('secret-sauce')
    cy.get('#login-button').click()
    cy.get('[data-test="error"]').should('be.visible').and('contain', 'Epic sadface: Username and password do not match any user in this service')
  })

  it('Login com senha invalida', () => {
    cy.visit('https://www.saucedemo.com/')
    cy.get('#user-name').type('standard_user')
    cy.get('#password').type('wrong-password')
    cy.get('#login-button').click()
    cy.get('[data-test="error"]').should('be.visible').and('contain', 'Epic sadface: Username and password do not match any user in this service')
  })

  it('Login com sucesso', () => {
    cy.visit('https://www.saucedemo.com/')
    cy.get('#user-name').type('standard_user')
    cy.get('#password').type('secret_sauce')
    cy.get('#login-button').click()
    cy.get('[data-test="title"]').should('be.visible').and('contain', 'Products')
  })
})