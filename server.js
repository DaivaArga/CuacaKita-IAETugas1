const express = require('express');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));
app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

function getWeatherLabel(code) {
  const weatherCodes = {
    0: 'Cerah',
    1: 'Sebagian cerah',
    2: 'Berawan sebagian',
    3: 'Mendung',
    45: 'Berkabut',
    48: 'Kabut beku',
    51: 'Gerimis ringan',
    53: 'Gerimis sedang',
    55: 'Gerimis lebat',
    61: 'Hujan ringan',
    63: 'Hujan sedang',
    65: 'Hujan lebat',
    71: 'Salju ringan',
    73: 'Salju sedang',
    75: 'Salju lebat',
    80: 'Hujan lokal ringan',
    81: 'Hujan lokal sedang',
    82: 'Hujan lokal lebat',
    95: 'Badai petir',
    96: 'Badai petir dengan hujan es ringan',
    99: 'Badai petir dengan hujan es lebat'
  };

  return weatherCodes[code] || 'Kondisi cuaca tidak diketahui';
}

async function getCoordinateByCity(city) {
  const url = `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(city)}&count=1&language=id&format=json`;
  const response = await fetch(url);

  if (!response.ok) {
    throw new Error('Gagal mengambil data lokasi dari API.');
  }

  const data = await response.json();

  if (!data.results || data.results.length === 0) {
    throw new Error('Kota tidak ditemukan. Coba gunakan nama kota lain.');
  }

  return data.results[0];
}

async function getWeatherByCoordinate(latitude, longitude) {
  const params = new URLSearchParams({
    latitude,
    longitude,
    current: 'temperature_2m,relative_humidity_2m,weather_code,wind_speed_10m',
    daily: 'temperature_2m_max,temperature_2m_min,precipitation_probability_max',
    timezone: 'auto',
    forecast_days: '5'
  });

  const url = `https://api.open-meteo.com/v1/forecast?${params.toString()}`;
  const response = await fetch(url);

  if (!response.ok) {
    throw new Error('Gagal mengambil data cuaca dari API.');
  }

  return response.json();
}

async function getWeatherData(city) {
  const location = await getCoordinateByCity(city);
  const weather = await getWeatherByCoordinate(location.latitude, location.longitude);

  return {
    city: location.name,
    country: location.country,
    latitude: location.latitude,
    longitude: location.longitude,
    current: {
      temperature: weather.current.temperature_2m,
      humidity: weather.current.relative_humidity_2m,
      windSpeed: weather.current.wind_speed_10m,
      weatherCode: weather.current.weather_code,
      weatherLabel: getWeatherLabel(weather.current.weather_code),
      time: weather.current.time
    },
    forecast: weather.daily.time.map((date, index) => ({
      date,
      maxTemp: weather.daily.temperature_2m_max[index],
      minTemp: weather.daily.temperature_2m_min[index],
      rainProbability: weather.daily.precipitation_probability_max[index]
    }))
  };
}

app.get('/', (req, res) => {
  res.render('index', {
    weather: null,
    error: null,
    keyword: ''
  });
});

app.post('/weather', async (req, res) => {
  const city = req.body.city;

  if (!city || city.trim() === '') {
    return res.render('index', {
      weather: null,
      error: 'Nama kota wajib diisi.',
      keyword: ''
    });
  }

  try {
    const weather = await getWeatherData(city.trim());

    res.render('index', {
      weather,
      error: null,
      keyword: city.trim()
    });
  } catch (error) {
    res.render('index', {
      weather: null,
      error: error.message,
      keyword: city.trim()
    });
  }
});

app.get('/api/weather', async (req, res) => {
  const city = req.query.city;

  if (!city || city.trim() === '') {
    return res.status(400).json({
      status: 'error',
      message: 'Parameter city wajib diisi. Contoh: /api/weather?city=Surabaya'
    });
  }

  try {
    const weather = await getWeatherData(city.trim());
    res.json({
      status: 'success',
      data: weather
    });
  } catch (error) {
    res.status(404).json({
      status: 'error',
      message: error.message
    });
  }
});

app.use((req, res) => {
  res.status(404).render('index', {
    weather: null,
    error: 'Halaman tidak ditemukan.',
    keyword: ''
  });
});

app.listen(PORT, () => {
  console.log(`Server berjalan di http://localhost:${PORT}`);
});
