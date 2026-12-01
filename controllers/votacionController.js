exports.obtenerSufragios = async (req, res) => {
  try {
    const [filas] = await db.query(
      `SELECT
         s.id,
         CONCAT(t.nombres, ' ', t.apellidos) AS votante,
         t.dni,
         CASE
           WHEN c.dni = '00000000' THEN 'Voto Nulo'
           ELSE CONCAT(c.nombres, ' ', c.apellidos)
         END AS candidato,
         s.emitido_en AS fecha
       FROM sufragios s
       INNER JOIN trabajadores t ON s.votante_id = t.id
       INNER JOIN trabajadores c ON s.candidato_id = c.id
       ORDER BY s.id DESC`
    );
    res.json(filas);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.registrarSufragio = async (req, res) => {
  try {
    const { dni, candidato_id, proceso_id } = req.body;

    if (!dni || !candidato_id) {
      return res.status(400).json({ error: 'Faltan DNI o selección de voto' });
    }

    const dniLimpio = dni.trim();

    const [trabajadores] = await db.query(
      'SELECT id, nombres, apellidos, ya_voto FROM trabajadores WHERE dni = ? LIMIT 1',
      [dniLimpio]
    );

    if (trabajadores.length === 0) {
      return res.status(403).json({
        error: 'El trabajador no está registrado. No puede votar.'
      });
    }

    const votante = trabajadores[0];

    if (votante.ya_voto === 1) {
      return res.status(400).json({
        error: 'Este trabajador ya emitió su voto.'
      });
    }

    let idProceso = proceso_id;
    if (!idProceso) {
      const [proc] = await db.query(
        'SELECT id FROM procesos_electorales ORDER BY id ASC LIMIT 1'
      );
      if (proc.length === 0) {
        return res.status(400).json({
          error: 'Primero crea al menos un proceso en procesos_electorales'
        });
      }
      idProceso = proc[0].id;
    }

    const [votoPrevio] = await db.query(
      'SELECT id FROM sufragios WHERE proceso_id = ? AND votante_id = ? LIMIT 1',
      [idProceso, votante.id]
    );

    if (votoPrevio.length > 0) {
      return res.status(400).json({
        error: 'Este trabajador ya registró un voto en este proceso.'
      });
    }

    let idCandidatoFinal = candidato_id;

    if (String(candidato_id) === 'NULO') {
      const [nuloExistente] = await db.query(
        "SELECT id FROM trabajadores WHERE dni = '00000000' LIMIT 1"
      );

      if (nuloExistente.length > 0) {
        idCandidatoFinal = nuloExistente[0].id;
      } else {
        const [insertNulo] = await db.query(
          `INSERT INTO trabajadores (dni, nombres, apellidos, cargo, area, es_candidato, ya_voto)
           VALUES ('00000000', 'Voto', 'Nulo', 'Sistema', 'Nulo', 0, 1)`
        );
        idCandidatoFinal = insertNulo.insertId;
      }
    }

    await db.query(
      'INSERT INTO sufragios (proceso_id, votante_id, candidato_id) VALUES (?, ?, ?)',
      [idProceso, votante.id, idCandidatoFinal]
    );

    await db.query(
      'UPDATE trabajadores SET ya_voto = 1 WHERE id = ?',
      [votante.id]
    );

    res.json({ ok: true });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};