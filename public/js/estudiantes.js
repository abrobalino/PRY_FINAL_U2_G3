var estudiantes = [];

var txt_nombre = document.getElementById("txt_nombre");
var txt_nota = document.getElementById("txt_nota");
var btn_agregar = document.getElementById("btn_agregar");
var btn_calcular = document.getElementById("btn_calcular");
var btn_limpiar = document.getElementById("btn_limpiar");

var tabla_estudiantes = document.getElementById("tabla_estudiantes");
var badge_total = document.getElementById("badge_total");

var total_estudiantes = document.getElementById("total_estudiantes");
var cont_aprobados = document.getElementById("cont_aprobados");
var cont_supletorio = document.getElementById("cont_supletorio");
var cont_reprobados = document.getElementById("cont_reprobados");
var promedio_general = document.getElementById("promedio_general");
var estado_curso = document.getElementById("estado_curso");

btn_agregar.addEventListener("click", function(){
    let nombre = txt_nombre.value.trim();
    let nota = parseFloat(txt_nota.value);

    if (nombre == "" || isNaN(nota) || nota < 0 || nota > 10) {
        alert("Ingrese nombre y nota valida (0-10)");
        return;
    }

    let estudiante = {
        id: estudiantes.length + 1,
        nombre: nombre,
        nota: nota,
        estado: obtenerEstado(nota)
    };

    estudiantes.push(estudiante);
    mostrarEstudiantes();
    limpiarFormulario();

    console.log(`Estudiante agregado: ${nombre} - ${nota}`);
});

btn_calcular.addEventListener("click", function(){
    if (estudiantes.length == 0) {
        alert("No hay estudiantes registrados");
        return;
    }

    let aprobados = 0, supletorio = 0, reprobados = 0;
    let suma = 0;

    for (let i = 0; i < estudiantes.length; i++) {
        let est = estudiantes[i];
        suma += est.nota;

        if (est.nota >= 7) aprobados++;
        else if (est.nota >= 5) supletorio++;
        else reprobados++;
    }

    let promedio = suma / estudiantes.length;
    let estado = promedio >= 7 ? "CURSO APROBADO" : "CURSO EN RIESGO";

    total_estudiantes.textContent = estudiantes.length;
    cont_aprobados.textContent = aprobados;
    cont_supletorio.textContent = supletorio;
    cont_reprobados.textContent = reprobados;
    promedio_general.textContent = promedio.toFixed(2);
    estado_curso.textContent = estado;
    estado_curso.className = promedio >= 7 ? "fw-bold text-success" : "fw-bold text-warning";
});

btn_limpiar.addEventListener("click", function(){
    if (confirm("Limpiar todos los estudiantes?")) {
        estudiantes = [];
        mostrarEstudiantes();
        limpiarFormulario();
        limpiarEstadisticas();
    }
});

function obtenerEstado(nota) {
    if (nota >= 7) return "APROBADO";
    if (nota >= 5) return "SUPLETORIO";
    return "REPROBADO";
}

function mostrarEstudiantes() {
    tabla_estudiantes.innerHTML = "";
    badge_total.textContent = estudiantes.length;

    estudiantes.forEach(function(est, index) {
        let fila = document.createElement("tr");
        fila.innerHTML = `
            <td>${est.id}</td>
            <td>${est.nombre}</td>
            <td class="fw-bold">${est.nota}</td>
            <td>
                <span class="badge ${est.estado.includes('APROBADO') ? 'text-bg-success' : 
                                   est.estado.includes('SUPLETORIO') ? 'text-bg-warning' : 'text-bg-danger'}">
                    ${est.estado}
                </span>
            </td>
            <td>
                <button class="btn btn-sm btn-danger" onclick="eliminarEstudiante(${est.id-1})">
                    Eliminar
                </button>
            </td>
        `;
        tabla_estudiantes.appendChild(fila);
    });
}

function eliminarEstudiante(posicion) {
    estudiantes.splice(posicion, 1);
    mostrarEstudiantes();
}

function limpiarFormulario() {
    txt_nombre.value = "";
    txt_nota.value = "";
    txt_nombre.focus();
}

function limpiarEstadisticas() {
    total_estudiantes.textContent = "0";
    cont_aprobados.textContent = "0";
    cont_supletorio.textContent = "0";
    cont_reprobados.textContent = "0";
    promedio_general.textContent = "0.0";
    estado_curso.textContent = "CALCULAR";
}

txt_nota.addEventListener("keypress", function(e) {
    if (e.key === "Enter") btn_agregar.click();
});
