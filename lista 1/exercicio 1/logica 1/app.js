let distanciaPercorrida //entrada - input
let combustivelEmlitros //emtrada - input
let consumoMedio //saída - output

distanciaPercorrida = prompt("INFORME A DISTANCIA A SER PERCORRIDCORIDA EM KM")

combustivelEmlitros = prompt("INFORME A QUANTIDADE GASTA DE COMBUSTIVEL EM LITROS")

distanciaPercorrida = parseFloat(distanciaPercorrida)
combustivelEmlitros = parseFloat(combustivelEmlitros)


consumoMedio = distanciaPercorrida / combustivelEmlitros


alert("O comsumo medio do veiculo é:"+ consumoMedio + "km/l")