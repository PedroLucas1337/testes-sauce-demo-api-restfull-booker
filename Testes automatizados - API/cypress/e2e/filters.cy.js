Cypress.on('uncaught:exception', () => false)

const baseUrl = 'https://restful-booker.herokuapp.com'
let token
let bookingId

describe('Filtros - GET /booking', () => {

  before(() => {
    cy.request('POST', `${baseUrl}/booking`, {
      firstname: 'Pedro', lastname: 'Lucas',
      totalprice: 500, depositpaid: true,
      bookingdates: { checkin: '2026-05-13', checkout: '2026-05-17' },
      additionalneeds: 'Breakfast'
    }).then((res) => { bookingId = res.body.bookingid })
  })

  it('Filtrar por firstname', () => {
    cy.request({
      method: 'GET',
      url: `${baseUrl}/booking?firstname=Pedro`,
    }).then((res) => {
      expect(res.status).to.eq(200)
      expect(res.body).to.be.an('array').and.have.length.greaterThan(0)
    })
  })

  it('Filtrar por lastname', () => {
    cy.request({
      method: 'GET',
      url: `${baseUrl}/booking?lastname=Lucas`,
    }).then((res) => {
      expect(res.status).to.eq(200)
      expect(res.body).to.be.an('array').and.have.length.greaterThan(0)
    })
  })

  it('Filtrar por checkin', () => {
    cy.request({
      method: 'GET',
      url: `${baseUrl}/booking?checkin=2026-05-13`,
    }).then((res) => {
      expect(res.status).to.eq(200)
      expect(res.body).to.be.an('array')
    })
  })

  it('Filtrar por checkout', () => {
    cy.request({
      method: 'GET',
      url: `${baseUrl}/booking?checkout=2026-05-17`,
    }).then((res) => {
      expect(res.status).to.eq(200)
      expect(res.body).to.be.an('array')
    })
  })

  it('Filtrar combinando firstname e lastname', () => {
    cy.request({
      method: 'GET',
      url: `${baseUrl}/booking?firstname=Pedro&lastname=Lucas`,
    }).then((res) => {
      expect(res.status).to.eq(200)
      expect(res.body).to.be.an('array').and.have.length.greaterThan(0)
    })
  })

})