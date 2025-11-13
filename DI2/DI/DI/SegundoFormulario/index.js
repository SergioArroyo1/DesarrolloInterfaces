let formulario = document.getElementById("formulario");
let email = document.getElementById("nombreCompleto");
let password = document.getElementById("correo");
let url = document.getElementById("url");
let monto = document.getElementById("monto");
let usuario = document.getElementById("usuario");
let comentario = document.getElementById("comentario");
let enviar = document.getElementById("enviar");

console.log(formulario, nombreCompleto, correo, url, monto, usuario, comentario, enviar)
enviar.addEventListener("click", (e) => {


    e.preventDefault()

    console.log(nombreCompleto.value)

    console.log(correo.value)

    console.log(url.value)

    console.log(monto.value)

    console.log(usuario.value)

    console.log(comentario.value)

    console.log(enviar.value)

    if(nombreCompleto.value && correo.value && url.value && monto.value && usuario.value && comentario.value && comentario.value){
        alert("Has enviado todo")
    }
    else{
        alert("No se han rellenado todos los campos")
    }
})

