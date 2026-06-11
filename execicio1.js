let distanciaPercorrida //entrada - input
let conbustivelEmlitros //entrada - input
let consumoMedio //saida - output

distanciaPercorrida = prompt("DIGITE A DENSTANCIA PERCORRIDA EM KM")

combustivlEmLitros = prompt("INFORME A QUANTIDADE GASTA DE CONBUSTEVEL EM LITROS")

distanciaPercorrida = parseFloat(distanciaPercorrida)
conbustivelEmlitros = parseFloat(conbustivelEmlitros)


consumoMedio = distanciaPercorrida / conbustivelEmlitros

alert("O consumo medio do veiculo e: " + consumoMedio + consumoMedio +"litros por km")