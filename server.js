const fs = require('fs');
const path = require('path');
const express = require('express');

const app = express();
const PORT = 3000;


app.use(express.static(path.join(__dirname, 'publico'))); 
app.use(express.json());

app.listen(PORT, () => {
    console.log(`Servidor rodando em http://localhost:${PORT}`);
});

app.get('/api/publico', async (requisicao, resposta) => {
    try {
        const dados = await lerBancoDeDados();
        resposta.json(dados);
    } catch (erro){
        console.error('Deu ruim: ' + erro);
        resposta.status(500).send("Não foi possível obter os dados do banco.");
    }
})

async function lerBancoDeDados(){
    const  dados = (await fs.promises.readFile(BASEDADOS, "utf-8")).trim().split(/\r?\n/);
    const produtos = [];
    dados.forEach(linha => {
        produtos.push(new produtos(linha));
    });

}