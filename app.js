const express = require("express");
const app = express();
const PORT = 8080;


app.get("/soma/:numUm1/:numDois"), (req, res) => { //rota para adição

    const { numUm, numDois } = req.query;
    if (isNaN(numUm) || isNaN(numDois))
        { return res.status(400).send(`entrada invalida`) };

    const { resultado = numUm + numDois } = req.query;
    return res.send(`resultado da soma : ${resultado}`);

};

app.get("/subtracao/:numUm/: numDois"), (req, res) => { //rota para subtração

    const { numUm, numDois } = req.query;
    if (isNaN(numUm) || isNaN(numDois))
    { return res.status(400).send(`entrada invalida`) };

    const { resultado = numUm - numDois } = req.query;
    return res.send(`resultado da subtração : ${resultado}`);
};

app.get("/multiplicacao/ :numUm/: numDois"), (req, res) => { //rota para multiplicação

    const { numUm, numDois } = req.query;
    if (isNaN(numUm)|| isNaN(numDois))
     { return res.status(400).send(`entrada invalida`) };

    const { resultado = numUm * numDois } = req.query;
    return res.send(`resultado da multiplicação : ${resultado}`);
};

app.get("/divisao/:numUm/:numDois"), (req, res) => { //rota para divisão

    const { numUm, numDois } = req.query;
    if (isNaN(numUm) || isNaN(numDois))
    { return res.status(400).send(`entrada invalida`) }; 
        
    const { resultado = numUm / numDois } = req.query;
    return res.send(`resultado da divisão: ${resultado}`);
};

app.listen(PORT, () => {
    console.log(`Servidor rodando em porta ${PORT}`)
});