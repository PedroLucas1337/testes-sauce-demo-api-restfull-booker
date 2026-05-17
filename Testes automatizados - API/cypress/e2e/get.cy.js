Cypress.on('uncaught:exception', () => false)

const baseUrl = 'https://restful-booker.herokuapp.com'
let token
let bookingId

describe('Get Booking', () => {

  before(() => {
    cy.request('POST', `${baseUrl}/auth`, {
      username: 'admin', password: 'password123'
    }).then((res) => { token = res.body.token })

    cy.request('POST', `${baseUrl}/booking`, {
      firstname: 'Pedro', lastname: 'Lucas',
      totalprice: 500, depositpaid: true,
      bookingdates: { checkin: '2026-05-13', checkout: '2026-05-17' },
      additionalneeds: 'Breakfast'
    }).then((res) => { bookingId = res.body.bookingid })
  })

  it('ID inválido retorna 404', () => {
    cy.request({
      method: 'GET',
      url: `${baseUrl}/booking/999999`,
      failOnStatusCode: false
    }).then((res) => {
      expect(res.status).to.eq(404)
    })
  })

  it('Get booking por ID válido', () => {
    cy.request({
      method: 'GET',
      url: `${baseUrl}/booking/${bookingId}`,
    }).then((res) => {
      expect(res.status).to.eq(200)
      expect(res.body).to.have.property('firstname', 'Pedro')
      expect(res.body).to.have.property('lastname', 'Lucas')
    })
  })

  it('Get all bookings', () => {
    cy.request({
      method: 'GET',
      url: `${baseUrl}/booking`,
    }).then((res) => {
      expect(res.status).to.eq(200)
      expect(res.body).to.be.an('array')
    })
  })
})