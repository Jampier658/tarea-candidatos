document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("formVotacion");
  const listaCandidatos = document.getElementById("listaCandidatos");
  const mensajeEstado = document.getElementById("mensajeEstado");
  const inputFecha = document.getElementById("fecha");

  // Pone la fecha de hoy por defecto
  if (inputFecha) {
    inputFecha.value = new Date().toISOString().split("T")[0];
  }

  // Padrón de personas registradas habilitadas para votar (puedes conectarlo a tu MySQL)
  const registrados = [
    { nombre: "Jampier", apellido: "Valencia" },
    { nombre: "Carlos", apellido: "Mendoza" },
    { nombre: "Lucía", apellido: "Paredes" },
    { nombre: "María", apellido: "Torres" }
  ];

  // Candidatos con sus propuestas
  const candidatos = [
    {
      id: 1,
      nombre: "Lista 1 - Innovación Estudiantil",
      propuestas: [
        "Implementar talleres prácticos de programación y soporte técnico.",
        "Ampliar el horario y acceso a la biblioteca virtual."
      ]
    },
    {
      id: 2,
      nombre: "Lista 2 - Compromiso y Gestión",
      propuestas: [
        "Mejorar el equipamiento de proyectores y laptops en las aulas.",
        "Organizar ferias tecnológicas y actividades deportivas."
      ]
    }
  ];

  const yaVotaron = new Set();

  // Renderizar candidatos y propuestas para elegir
  listaCandidatos.innerHTML = candidatos
    .map(
      (c) => `
      <div class="card-candidato" style="border:1px solid #ccc; padding:12px; margin-bottom:10px; border-radius:8px;">
        <label style="font-weight:bold; display:block; cursor:pointer;">
          <input type="radio" name="candidato" value="${c.id}" required />
          ${c.nombre}
        </label>
        <ul>
          ${c.propuestas.map((p) => `<li>${p}</li>`).join("")}
        </ul>
      </div>
    `
    )
    .join("");

  form.addEventListener("submit", async (e) => {
    e.preventDefault();

    const nombre = document.getElementById("nombre").value.trim();
    const apellido = document.getElementById("apellido").value.trim();
    const fecha = inputFecha.value;
    const seleccionado = document.querySelector('input[name="candidato"]:checked');

    // 1. Verificar que esté en el padrón de registrados
    const estaRegistrado = registrados.some(
      (r) =>
        r.nombre.toLowerCase() === nombre.toLowerCase() &&
        r.apellido.toLowerCase() === apellido.toLowerCase()
    );

    if (!estaRegistrado) {
      mensajeEstado.style.color = "red";
      mensajeEstado.textContent = "No estás registrado en el padrón electoral. No puedes votar.";
      return;
    }

    // 2. Evitar doble voto
    const claveVotante = `${nombre.toLowerCase()}_${apellido.toLowerCase()}`;
    if (yaVotaron.has(claveVotante)) {
      mensajeEstado.style.color = "orange";
      mensajeEstado.textContent = "Este usuario ya registró su voto anteriormente.";
      return;
    }

    if (!seleccionado) {
      mensajeEstado.style.color = "red";
      mensajeEstado.textContent = "Selecciona un candidato antes de votar.";
      return;
    }

    yaVotaron.add(claveVotante);
    mensajeEstado.style.color = "green";
    mensajeEstado.textContent = `Voto registrado correctamente para ${nombre} ${apellido} (${fecha}).`;
    form.reset();
    inputFecha.value = new Date().toISOString().split("T")[0];
  });
});