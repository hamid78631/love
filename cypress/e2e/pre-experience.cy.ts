describe('Pré-experience flow', ()=>{
  it('holds the heart and reveals the welcome', ()=>{
    cy.visit('/pre-experience')
    cy.get('.pre-heart').trigger('pointerdown')
    cy.wait(2200)
    cy.get('h1').contains('Bienvenue dans notre jardin secret')
  })
})