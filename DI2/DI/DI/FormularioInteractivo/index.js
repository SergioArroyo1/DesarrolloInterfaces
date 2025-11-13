const nombre = document.getElementById("nombre");
// Obtiene el input del nombre
const apellidos = document.getElementById("apellidos");
// Obtiene el input de apellidos
const dni = document.getElementById("dni");
// Obtiene el input del DNI
const nie = document.getElementById("nie");
// Obtiene el input del NIE

const contenedorInputs = document.getElementById("contenedorInputs");
// Obtiene el contenedor principal de inputs

const radioDni = document.getElementById("radioDni");
// Obtiene el radio para DNI
const radioNie = document.getElementById("radioNie");
// Obtiene el radio para NIE

const edad = document.getElementById("edad");
// Input de edad
const politica = document.getElementById("politica");
// Checkbox de política
const contenedorNie = document.getElementById("contenedorNie");
// Contenedor visual para NIE
const contenedorDni = document.getElementById("contenedorDni");
// Contenedor visual para DNI

const formulario = document.getElementById("miFormulario");
// Formulario principal
const listaInputs = [];
// Array donde se guardarán los valores del formulario

// ocultar contenedores

//if (radioDni.checked) {
contenedorDni.style.display = "grid";
contenedorNie.style.display = "none";
//}
// Inicialmente, solo se muestra el campo DNI; NIE está oculto.

radioDni.addEventListener("click", () => {
    contenedorDni.style.display = "grid";
    contenedorNie.style.display = "none";
    // Si elige DNI, muestra el campo de DNI y oculta NIE
    nie.value = "";
    // Limpia el campo NIE
})

radioNie.addEventListener("click", () => {
    contenedorDni.style.display = "none";
    contenedorNie.style.display = "grid";
    // Si elige NIE, muestra el campo NIE y oculta DNI
    dni.value = "";
    // Limpia el campo DNI
})

formulario.addEventListener("submit", (e) => {
    e.preventDefault()
    // Previene el envío normal del formulario

    listaInputs.push({ id: "nombre", valor: nombre.value });
    // Guarda el valor del nombre

    listaInputs.push({ id: "apellidos", valor: apellidos.value });
    // Guarda el valor de apellidos

    listaInputs.push({ id: "edad", valor: edad.value });
    // Guarda la edad

    listaInputs.push({ id: "politica", valor: politica.value });
    // Guarda si aceptó la política

    if (radioDni.checked) {
        listaInputs.push({ id: "dni", valor: dni.value });
        // Si eligió DNI, guarda el valor del DNI
    }
    if (radioNie.checked) {
        listaInputs.push({ id: "nie", valor: nie.value })
        // Si eligió NIE, guarda el valor del NIE
    }

    localStorage.setItem("misDatos", JSON.stringify(listaInputs));
    // Guarda todos los valores en el localStorage en formato JSON

    console.log(localStorage.getItem("misDatos"))
    // Muestra lo almacenado en consola

    setInterval(() => {
        console.log("kurononokin")
        // Cada 3 segundos escribe "kurononokin" en la consola
    }, 3000)

    setTimeout(() => {
        alert("tengo tus datos")
        // A los 5 segundos, muestra una alerta
    }, 5000)
})