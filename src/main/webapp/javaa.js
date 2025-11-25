/**Haga una página web que contenga un formulario donde  el usuario pueda ingresar:

Cantidad de entradas a comprar
Día de la semana (por ejemplo: lunes, martes, miércoles, etc.)
Edad del espectador [Leer el apartado adicional]

El sistema debe calcular cuánto debe pagar el usuario según las siguientes reglas:

🔹 Precio base:  Cada entrada cuesta $1200

🔹 Regla especial para los miércoles (2×1)

🔹 Descuentos por edad: 
Menores de 12 años: 20% descuento
Mayores de 65 años: 30% descuento


🔹 Adicional: Sobre la edad
La entrada de edades se recomienda hacerlo con un bucle  y prompts.
Pueden probar a realizar 10 campos de entrada de edad a través de inputs y en función del valor de la cantidad de entradas a comprar se habiliten o deshabiliten, esta opción es más compleja a la hora de la lectura y en la prueba no se hará nada de este nivel aún.
 * 
 */

function agregarEntradas(){
	const numeroEntradas =Number( document.getElementById("numeroEntradas").value);
	const diaSemana = document.getElementById("diaSemana").value;
	const edadUsuario = Number(document.getElementById("edadUsuario").value);
	let precioEntrada =1200;
	 let precioEntradaTotal ="";
	//let i = 0
	//for(i=0;numeroEntradas>i;i++){
		//precioEntrada+precioEntrada;
	
if(numeroEntradas <= 0){
	alert("Debe comprar alguna entrada")
	return;
}
	
	//if(diaSemana === "3" && numeroEntradas%2 == 0){
		precioEntrada/2;
		
	
	//}
	if(edadUsuario <=12){
		precioEntrada = precioEntrada *0.80;
	}
	else if(edadUsuario >= 65){
		precioEntrada = precioEntrada *0.70;
	}
	else{
		precioEntrada = 1200
	}
	precioEntradaTotal = precioEntrada * numeroEntradas;
	
	
	
	precioEntradaTotal = precioEntrada * numeroEntradas;
	//}
	const listaResultadosElemento = document.getElementById("listaResultados");
	    
		if (diaSemana == "Miercoles" && numeroEntradas%2 == 0){
		listaResultadosElemento.innerHTML +="<li>Usted ha comprado " + numeroEntradas +" entradas. El "+diaSemana+ ". El precio  por entrada es: $" + precioEntrada +  " precio entrada total $"+precioEntradaTotal/2 +     "</li>"   ;
			alert("esto ha ocurrido")}
		else{
		listaResultadosElemento.innerHTML += "<li>Usted ha comprado " + numeroEntradas +" entradas. El " +diaSemana+  ". El precio  por entrada es: $" + precioEntrada +  " precio entrada total $"+precioEntradaTotal+     "</li>"   ;
	}
		}

