const buscador = document.getElementById('buscador');
const nombreContacto = document.querySelectorAll('.nombreContacto');
const numeroContacto = document.querySelectorAll('.numeroContacto');

buscador.addEventListener("input", () =>{

  nombreContacto.forEach(nombre => {
    const texto = buscador.value;
    if(texto == nombreContacto){
      console.log(`Si: ${nombreContacto}`);
    }
    else{
      console.log(`No: ${nombreContacto}`);
    }
  })
});

