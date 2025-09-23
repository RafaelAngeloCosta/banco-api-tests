const request = require('supertest');
const postLogin = require('../fixtures/postLogin.json')


 const obterToken = async (usuario, senha)  =>{
 //Capturar o token
        const bodyLogin = {...postLogin}
            const respostaLogin = await request(process.env.BASE_URL)
                .post('/login')
                .set('Content-Type', 'application/json')
                .send(bodyLogin)

            return respostaLogin.body.token


 }
 
module.exports = {
    obterToken
}
