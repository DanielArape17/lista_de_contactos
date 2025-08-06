const buscador = document.getElementById('buscador');
const nombreContacto = document.querySelectorAll('.nombreContacto');
const numeroContacto = document.querySelectorAll('.numeroContacto');

buscador.addEventListener("input", () =>{

  nombreContacto.forEach(contactoNL => {
    const texto = buscador.value;
    const contacto = contactoNL.textContent.split(" ");

    if(contacto[0].startsWith(texto) || contacto[1].startsWith(texto) ){
      contactoNL.style.display = "flex";
    }
    else{
      contactoNL.style.display = "none";
    }
  })
});

