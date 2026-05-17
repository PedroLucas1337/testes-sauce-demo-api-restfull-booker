Cypress.on('uncaught:exception', () => false)

const baseUrl = 'https://restful-booker.herokuapp.com'
let token
let bookingId

describe('Create Booking', () => {

  before(() => {
    cy.request('POST', `${baseUrl}/auth`, {
      username: 'admin', password: 'password123'
    }).then((res) => { token = res.body.token })
  })

  it('Criar booking com campos faltando', () => {
    cy.request({
      method: 'POST',
      url: `${baseUrl}/booking`,
      body: {
        firstname: 'Teste',
        lastname: 'Jr',
      },
      failOnStatusCode: false
    }).then((res) => {
      expect(res.status).to.not.eq(200)
    })
  })

  it('Criar booking corretamente', () => {
    cy.request({
      method: 'POST',
      url: `${baseUrl}/booking`,
      headers: { 'Content-Type': 'application/json' },
      body: {
        firstname: 'Teste',
        lastname: 'Jr',
        totalprice: 300,
        depositpaid: true,
        bookingdates: {
          checkin: '2026-05-13',
          checkout: '2026-05-17'
        },
        additionalneeds: 'my new job'
      }
    }).then((res) => {
      expect(res.status).to.eq(200)
      expect(res.body).to.have.property('bookingid')
      bookingId = res.body.bookingid
    })
  })
})