Cypress.on('uncaught:exception', () => false)

const baseUrl = 'https://restful-booker.herokuapp.com'
let token
let bookingId

// ─── AUTH ───────────────────────────────────────────────────────────────────

describe('Auth - Create Token', () => {

  it('Campos vazios', () => {
    cy.request({
      method: 'POST',
      url: `${baseUrl}/auth`,
      body: { username: '', password: '' },
      failOnStatusCode: false
    }).then((res) => {
      expect(res.status).to.eq(200)
      expect(res.body).to.have.property('reason')
    })
  })

  it('Usuário incorreto', () => {
    cy.request({
      method: 'POST',
      url: `${baseUrl}/auth`,
      body: { username: 'usuario_errado', password: 'password123' },
      failOnStatusCode: false
    }).then((res) => {
      expect(res.status).to.eq(200)
      expect(res.body.reason).to.eq('Bad credentials')
    })
  })

  it('Senha incorreta', () => {
    cy.request({
      method: 'POST',
      url: `${baseUrl}/auth`,
      body: { username: 'admin', password: 'senha_errada' },
      failOnStatusCode: false
    }).then((res) => {
      expect(res.status).to.eq(200)
      expect(res.body.reason).to.eq('Bad credentials')
    })
  })

  it('Autenticação correta', () => {
    cy.request({
      method: 'POST',
      url: `${baseUrl}/auth`,
      body: { username: 'admin', password: 'password123' },
    }).then((res) => {
      expect(res.status).to.eq(200)
      expect(res.body).to.have.property('token')
      token = res.body.token
    })
  })
})