const express = require("express");
const app = express();
const PORT = 8080;

app.get("/calculadora", (req, res) =>{ //entrai os parametros usando req.query
                                  //operação é o tipo de operação(soma,subtração,multiplicação ou divisão)

   try {
     const{operacao, numUm, numDois,} = req.query; 
    if(isNaN(numUm) || isNaN(numDois)){
        return res.status(400).send("Digite um numero")
    }
    const numberUm = parseFloat(numUm)
    const numberDois = parseFloat(numDois)

     switch (operacao) {
        case "soma": //se escolheu soma
            resultado = numberUm + numberDois;
         break;
     
        case "subtracacao": //se escolheu subtração
           resultado = numberUm - numberDois;
        break;
        case "multiplicacao": // se escolheu multiplicação
             resultado = numberUm * numberDois;
             break;
        
         case "divisao": // se escolheu divisão
            if (numberDois === 0 || numberUm === 0) {
                return res.status(400).send("Divisão por zero não é permitida.");}    
        
        resultado = numberUm / numberDois;
        default: return res.status(400).send("Operação inválida. Use soma, subtração, multiplicação ou divisão");
            
        
     }

     res.send(`Resultado: ${resultado}`) //res.send responde 
   } catch (error) {
    res.status(400).send(`Erro: S${error.message}`);
   }

} );


app.listen(PORT, () => {
    console.log(`Servidor rodando em porta ${PORT}`)
});  