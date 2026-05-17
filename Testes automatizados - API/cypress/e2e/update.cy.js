Cypress.on('uncaught:exception', () => false)

const baseUrl = 'https://restful-booker.herokuapp.com'
let token
let bookingId

describe('Update Booking', () => {

  before(() => {
    cy.request('POST', `${baseUrl}/auth`, {
      username: 'admin', password: 'password123'
    }).then((res) => { token = res.body.token })

    cy.request('POST', `${baseUrl}/booking`, {
      firstname: 'Teste', lastname: 'Jr',
      totalprice: 500, depositpaid: true,
      bookingdates: { checkin: '2026-05-13', checkout: '2026-05-17' },
      additionalneeds: 'a new job'
    }).then((res) => { bookingId = res.body.bookingid })
  })

  it('PUT com campos faltando retorna 400', () => {
    cy.request({
      method: 'PUT',
      url: `${baseUrl}/booking/${bookingId}`,
      headers: {
        'Content-Type': 'application/json',
        Cookie: `token=${token}`
      },
      body: {
        firstname: 'Teste 2',
        lastname: 'Jr 2'
      },
      failOnStatusCode: false
    }).then((res) => {
      expect(res.status).to.eq(400)
    })
  })

  it('PUT - Atualizar booking completo', () => {
    cy.request({
      method: 'PUT',
      url: `${baseUrl}/booking/${bookingId}`,
      headers: {
        'Content-Type': 'application/json',
        Cookie: `token=${token}`
      },
      body: {
        firstname: 'Teste 2',
        lastname: 'Jr 2',
        totalprice: 300,
        depositpaid: true,
        bookingdates: { checkin: '2026-05-13', checkout: '2026-05-17' },
        additionalneeds: 'A job in Betalent'
      }
    }).then((res) => {
      expect(res.status).to.eq(200)
      expect(res.body).to.have.property('firstname', 'Teste 2')
    })
  })

  it('PATCH - Atualizar booking parcialmente', () => {
    cy.request({
      method: 'PATCH',
      url: `${baseUrl}/booking/${bookingId}`,
      headers: {
        'Content-Type': 'application/json',
        Cookie: `token=${token}`
      },
      body: {
        firstname: 'Teste 3',
        lastname: 'Jr 3'
      }
    }).then((res) => {
      expect(res.status).to.eq(200)
      expect(res.body).to.have.property('firstname', 'Teste 3')
    })
  })
})