document.addEventListener('DOMContentLoaded', async () => {
  const tbody = document.getElementById('tabla-resultados');

  try {
    const res = await fetch('/api/resumen');
    const data = await res.json();

    if (!res.ok) {
      throw new Error(data.error || `Error HTTP ${res.status}`);
    }

    document.getElementById('total-procesos').textContent = data.procesosActivos ?? 0;
    document.getElementById('total-trabajadores').textContent = data.totalTrabajadores ?? 0;
    document.getElementById('total-candidatos').textContent = data.totalCandidatos ?? 0;
    document.getElementById('total-votos').textContent = data.totalVotos ?? 0;

    const resultados = Array.isArray(data.resultados) ? data.resultados : [];

    if (resultados.length === 0) {
      tbody.innerHTML = '<tr><td colspan="4">No hay candidatos registrados aún.</td></tr>';
      return;
    }

    tbody.innerHTML = resultados.map((item) => `
      <tr>
        <td><strong>${item.candidato}</strong></td>
        <td>${item.cargo_area}</td>
        <td>${item.propuesta || 'Sin propuesta registrada'}</td>
        <td><strong>${item.total_votos ?? 0}</strong></td>
      </tr>
    `).join('');
  } catch (error) {
    console.error('Error en /api/resumen:', error);
    tbody.innerHTML = `<tr><td colspan="4">No se pudieron cargar los resultados (${error.message}).</td></tr>`;
  }
});