// ====================================
// 1. Lógica de Acceso (index.html)
// ====================================

// PIN correcto para el acceso
const PIN_CORRECTO = "1234";

/**
 * Función que valida el PIN ingresado y muestra el menú de evaluaciones.
 */
function validarPin() {
    // 8. Muestre un elemento que posea id y el lugar en JavaScript (script) donde se use.
    const pinInput = document.getElementById("pinInput"); 
    const pinIngresado = pinInput.value;
    const mensajeError = document.getElementById("mensajeError");

    // 2. Muestre el sector del código que permite validar el PIN para mostrar el menú de evaluaciones.
    if (pinIngresado === PIN_CORRECTO) {
        document.getElementById('accesoView').style.display = 'none';
        document.getElementById('menuView').style.display = 'block';
        mensajeError.style.display = 'none';
    } else {
        mensajeError.textContent = "PIN incorrecto. Intenta de nuevo.";
        mensajeError.style.color = 'red';
        mensajeError.style.display = 'block';
        pinInput.value = '';
    }
}

// ====================================
// 2. Lógica de Calificación (Evaluaciones)
// ====================================

// Definiciones de respuestas correctas para cada prueba
const respuestasMatematicas = ['12', '9', '5', 'equilatero', '4'];
const respuestasFisica = ['newton', 'segunda_ley', '9.8', 'potencia', 'distancia / tiempo'];
const respuestasQuimica = ['o', '1', 'covalente', 'H2O', 'donador de protones'];
const respuestasLenguaje = ['el_perro', 'adjetivo', 'contento', 'interrogacion', 'luces'];

/**
 * 5. Muestre la función JavaScript que se invoca al presionar el botón para calificar alguna evaluación.
 * Función genérica para calificar una evaluación.
 * @param {Array<string>} respuestasCorrectas - Array con los valores de las respuestas correctas.
 */
function calificarPrueba(respuestasCorrectas) {
    let correctas = 0;
    const totalPreguntas = respuestasCorrectas.length;

    for (let i = 1; i <= totalPreguntas; i++) {
        const nombreRadio = `pregunta${i}`;
        const respuestaSeleccionada = document.querySelector(`input[name="${nombreRadio}"]:checked`);

        if (respuestaSeleccionada) {
            const valorRespuesta = respuestaSeleccionada.value;
            // Comparar la respuesta seleccionada con la respuesta correcta para la pregunta i
            if (valorRespuesta === respuestasCorrectas[i - 1]) {
                correctas++;
            }
        }
    }

    // Calcular el porcentaje
    const porcentaje = (correctas / totalPreguntas) * 100;

    // 6. Muestre el elemento HTML donde se muestra el resultado de la calificación de la evaluación de Lenguaje.
    const resultadoElemento = document.getElementById('resultadoCalificacion');

    resultadoElemento.textContent = `Obtuviste ${correctas} de ${totalPreguntas} respuestas correctas. (${porcentaje.toFixed(0)}%)`;

    // 7. Muestre un sector de estilos. (Ajuste dinámico del color según el porcentaje)
    if (porcentaje === 100) {
        resultadoElemento.style.backgroundColor = '#d4edda'; // Verde claro
        resultadoElemento.style.color = '#155724'; // Verde oscuro
        resultadoElemento.style.borderColor = '#c3e6cb';
    } else if (porcentaje >= 60) {
        resultadoElemento.style.backgroundColor = '#fff3cd'; // Amarillo claro
        resultadoElemento.style.color = '#856404'; // Amarillo oscuro
        resultadoElemento.style.borderColor = '#ffeeba';
    } else {
        resultadoElemento.style.backgroundColor = '#f8d7da'; // Rojo claro
        resultadoElemento.style.color = '#721c24'; // Rojo oscuro
        resultadoElemento.style.borderColor = '#f5c6cb';
    }

    // Deshabilitar los inputs para evitar cambiar las respuestas
    document.querySelectorAll('input[type="radio"]').forEach(radio => radio.disabled = true);
    // Ocultar el botón de calificar
    document.querySelector('.boton-principal[onclick]').style.display = 'none';

    resultadoElemento.style.display = 'block';
}