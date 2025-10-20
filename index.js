const express = require('express');
const axios = require('axios');
require('dotenv').config();

const app = express();
const PORT = 3000;

app.get('/clima/:ciudad', async (req, res) => {
  const ciudad = req.params.ciudad;
  const apiKey = process.env.API_KEY;

  try {
    const url = `https://api.openweathermap.org/data/2.5/weather?q=${ciudad}&appid=${apiKey}&units=metric&lang=es`;
    const respuesta = await axios.get(url);
    const datos = respuesta.data;

    res.json({
      ciudad: datos.name,
      pais: datos.sys.country,
      temperatura: `${datos.main.temp} °C`,
      descripcion: datos.weather[0].description,
    });
  } catch (error) {
    if (error.response && error.response.status === 404) {
      res.status(404).json({ error: 'Ciudad no encontrada' });
    } else {
      res.status(500).json({ error: 'Error al obtener los datos del clima' });
    }
  }
});

app.listen(PORT, () => {
  console.log(`Servidor corriendo en http://localhost:${PORT}`);
});
