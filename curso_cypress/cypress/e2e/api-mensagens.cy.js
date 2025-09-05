describe('Api Adopet', () => {    
    

    it ('Mensagens da API', () =>{
        cy.request({
            method: 'GET',
            url: 'https://adopet-api-i8qu.onrender.com/mensagem/96056d89-8ddc-44b4-96da-d6e6f9ccf112',
            headers: {
                authorization: cypress.env('authorization')
            }

        }).then((res) => {
        expect(res.status).to.be.equal(200)
        expect(res.body).is.not.empty
        expect(res.body).to.have.property('msg')        
        
        })
    })
})

