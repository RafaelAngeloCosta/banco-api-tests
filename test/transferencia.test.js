const request = require('supertest');
const { expect } = require('chai');
require('dotenv').config();
const { obterToken } = require('../helpers/autenticacao')
const postTransferencias = require('../fixtures/postTransferencias.json')


 describe('Testes relacionados a Transferências', () =>{
    describe('POST /transferencias', () =>{
        let token

        beforeEach( async () => { // o beforewach acontece sempre antes do IT
            token = await obterToken('julio.lima', '123456')

        })

        it('Deve retornar sucesso com 201 quando o valor transferências for igual ou acima de R$10,00.', async () => {
            
            const bodyTransferencias = {...postTransferencias}

            const resposta = await request(process.env.BASE_URL)
                .post('/transferencias')
                .set('Content-Type', 'application/json')
                .set('Authorization', 'Bearer ' + token)
                .send(bodyTransferencias)

                 expect(resposta.status).to.equal(201); 
                 //console.log(resposta.body)
                 //expect(resposta.body.token).to.be.a('string');       
        })

        it('Deve retornar falha com 422 quando o valor transferências for abaixo de R$10,00.', async () => {
            const bodyTransferencias = {...postTransferencias}
            bodyTransferencias.valor = 7

            const resposta = await request('http://localhost:3000')
                .post('/transferencias')
                .set('Content-Type', 'application/json')
                .set('Authorization', 'Bearer ' + token)
                .send(bodyTransferencias)

                 expect(resposta.status).to.equal(422); 
                 //console.log(resposta.body)
                 //expect(resposta.body.token).to.be.a('string');   
        })

    })

})


