// Lógica del módulo de trabajadores (public/css/js/trabajadores.js)

document.addEventListener("DOMContentLoaded", () => {
  const formTrabajador = document.querySelector("form");
  const contenedorLista = document.querySelector("#lista-trabajadores, tbody, .lista-trabajadores");
  const inputBuscar = document.querySelector("#buscar-trabajador, input[type='search']");

  let trabajadores = [
    { nombre: "Carlos Mendoza", cargo: "Coordinador de Aula", area: "Biblioteca", estado: "Activo" },
    { nombre: "Lucía Paredes", cargo: "Soporte Técnico", area: "Laboratorio", estado: "Activo" },
  ];

  function renderizarTrabajadores(lista) {
    if (!contenedorLista) return;

    if (lista.length === 0) {
      contenedorLista.innerHTML = `<tr><td colspan="4">No se encontraron trabajadores registrados.</td></tr>`;
      return;
    }

    contenedorLista.innerHTML = lista
      .map(
        (t) => `
        <tr>
          <td>${t.nombre}</td>
          <td>${t.cargo}</td>
          <td>${t.area}</td>
          <td>${t.estado}</td>
        </tr>
      `
      )
      .join("");
  }

  if (formTrabajador) {
    formTrabajador.addEventListener("submit", (e) => {
      e.preventDefault();
      const datos = new FormData(formTrabajador);

      const nuevoTrabajador = {
        nombre: datos.get("nombre") || "Nuevo Trabajador",
        cargo: datos.get("cargo") || "Personal",
        area: datos.get("area") || "General",
        estado: "Activo",
      };

      trabajadores.push(nuevoTrabajador);
      renderizarTrabajadores(trabajadores);
      formTrabajador.reset();
    });
  }

  if (inputBuscar) {
    inputBuscar.addEventListener("input", (e) => {
      const texto = e.target.value.toLowerCase();
      const filtrados = trabajadores.filter(
        (t) =>
          t.nombre.toLowerCase().includes(texto) ||
          t.cargo.toLowerCase().includes(texto) ||
          t.area.toLowerCase().includes(texto)
      );
      renderizarTrabajadores(filtrados);
    });
  }

  renderizarTrabajadores(trabajadores);
});