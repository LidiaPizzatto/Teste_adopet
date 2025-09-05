describe('Api Perfil', () => {
    

    it ('Nome Perfil', () =>{
        cy.request({
            method: 'GET',
            url: 'https://adopet-api-i8qu.onrender.com/adotante/perfil/96056d89-8ddc-44b4-96da-d6e6f9ccf112',
            headers:Cypress.env()

        }).then((res) => {
        expect(res.status).to.be.equal(200)
        expect(res.body).is.not.empty
        expect(res.body).to.have.property('perfil')
        expect(res.body.perfil.nome).to.be.equal('Maria Flor dos Campos')
        })
    })
})

