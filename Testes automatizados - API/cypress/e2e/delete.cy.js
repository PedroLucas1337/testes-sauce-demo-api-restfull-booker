Cypress.on('uncaught:exception', () => false)

const baseUrl = 'https://restful-booker.herokuapp.com'
let token
let bookingId

describe('Delete Booking', () => {

  before(() => {
    cy.request('POST', `${baseUrl}/auth`, {
      username: 'admin', password: 'password123'
    }).then((res) => { token = res.body.token })

    cy.request('POST', `${baseUrl}/booking`, {
      firstname: 'Teste 2', lastname: 'Jr 2',
      totalprice: 500, depositpaid: true,
      bookingdates: { checkin: '2026-05-13', checkout: '2026-05-17' },
      additionalneeds: 'a new job'
    }).then((res) => { bookingId = res.body.bookingid })
  })

  it('ID inválido retorna 405', () => {
    cy.request({
      method: 'DELETE',
      url: `${baseUrl}/booking/999999`,
      headers: { Cookie: `token=${token}` },
      failOnStatusCode: false
    }).then((res) => {
      expect(res.status).to.eq(405)
    })
  })

  it('Deletar booking corretamente', () => {
    cy.request({
      method: 'DELETE',
      url: `${baseUrl}/booking/${bookingId}`,
      headers: { Cookie: `token=${token}` }
    }).then((res) => {
      expect(res.status).to.eq(201)
    })
  })
})