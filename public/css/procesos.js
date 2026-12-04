document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("formProceso");
  const contenedorCandidatos = document.getElementById("contenedorCandidatos");
  const tablaVotos = document.getElementById("tablaVotos");
  const mensaje = document.getElementById("mensaje");
  const inputFecha = document.getElementById("fecha");

  // Fecha actual por defecto
  inputFecha.value = new Date().toISOString().split("T")[0];

  // Lista de personas registradas habilitadas para votar
  const registrados = [
    { nombre: "Jampier", apellido: "Valencia" },
    { nombre: "Carlos", apellido: "Mendoza" },
    { nombre: "Lucía", apellido: "Paredes" },
    { nombre: "María", apellido: "Torres" }
  ];

  // Candidatos y sus propuestas
  const candidatos = [
    {
      id: "Candidato 1 - Lista Azul",
      nombre: "Candidato 1 - Lista Azul",
      propuestas: [
        "Implementar talleres prácticos de programación y mantenimiento.",
        "Ampliar el acceso a la biblioteca virtual en el laboratorio."
      ]
    },
    {
      id: "Candidato 2 - Lista Roja",
      nombre: "Candidato 2 - Lista Roja",
      propuestas: [
        "Mejorar el equipamiento de laptops y proyectores en aula.",
        "Organizar ferias tecnológicas y actividades deportivas."
      ]
    }
  ];

  const votosEmitidos = [];

  // Mostrar candidatos y propuestas con opción para elegir
  contenedorCandidatos.innerHTML = candidatos
    .map(
      (c) => `
      <div style="border: 1px solid #d1d5db; border-radius: 8px; padding: 12px; margin-bottom: 12px;">
        <label style="font-weight: bold; cursor: pointer; display: block;">
          <input type="radio" name="candidato" value="${c.nombre}" required />
          ${c.nombre}
        </label>
        <ul style="margin: 8px 0 0 20px;">
          ${c.propuestas.map((p) => `<li>${p}</li>`).join("")}
        </ul>
      </div>
    `
    )
    .join("");

  form.addEventListener("submit", (e) => {
    e.preventDefault();

    const nombre = document.getElementById("nombre").value.trim();
    const apellido = document.getElementById("apellido").value.trim();
    const fecha = inputFecha.value;
    const radioSeleccionado = document.querySelector('input[name="candidato"]:checked');

    // 1. Validar que el votante esté registrado
    const esRegistrado = registrados.some(
      (persona) =>
        persona.nombre.toLowerCase() === nombre.toLowerCase() &&
        persona.apellido.toLowerCase() === apellido.toLowerCase()
    );

    if (!esRegistrado) {
      mensaje.style.color = "red";
      mensaje.textContent = "No estás registrado. Solo pueden votar las personas registradas.";
      return;
    }

    // 2. Validar que no vote dos veces
    const yaVoto = votosEmitidos.some(
      (v) =>
        v.nombre.toLowerCase() === nombre.toLowerCase() &&
        v.apellido.toLowerCase() === apellido.toLowerCase()
    );

    if (yaVoto) {
      mensaje.style.color = "orange";
      mensaje.textContent = "Este usuario registrado ya emitió su voto.";
      return;
    }

    // 3. Guardar al instante sin quedarse colgado
    const candidatoElegido = radioSeleccionado.value;
    votosEmitidos.push({ nombre, apellido, fecha, candidatoElegido });

    tablaVotos.innerHTML = votosEmitidos
      .map(
        (v, index) => `
        <tr>
          <td>${index + 1}</td>
          <td>${v.nombre}</td>
          <td>${v.apellido}</td>
          <td>${v.fecha}</td>
          <td>${v.candidatoElegido}</td>
        </tr>
      `
      )
      .join("");

    mensaje.style.color = "green";
    mensaje.textContent = "Voto registrado correctamente.";
    form.reset();
    inputFecha.value = new Date().toISOString().split("T")[0];
  });
});