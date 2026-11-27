const express = require('express');

const app = express();
const PORT = process.env.PORT || 3000;

// Unity's WWW/UnityWebRequest may send requests from a different origin.
app.use((req, res, next) => {
  res.set('Access-Control-Allow-Origin', '*');
  res.set('Access-Control-Allow-Methods', 'GET, OPTIONS');
  res.set('Access-Control-Allow-Headers', 'Content-Type');
  if (req.method === 'OPTIONS') return res.sendStatus(204);
  next();
});

// Config in the format expected by NewVersionChecker / NewGameBanner.
// Replace Id with your game's Application.identifier.
const config = {
  Apps: [
    {
      Id: 'com.sneakdev.sneakgun',
      v_and: 1,
      v_ios: 1
    }
  ],
  AdsPeriod: 0,
  NewGameBanner: {
    IsActive: false,
    Id: '',
    gameTitle: '',
    AndroidUrl: '',
    Image: ''
  }
};

app.get('/', (req, res) => {
  res.json({ service: 'SneakGun config server', status: 'ok' });
});

app.get('/health', (req, res) => {
  res.json({ status: 'ok' });
});

// Endpoints used by NetworkManager.configsUrl
app.get(['/configs', '/AppsData.json', '/config'], (req, res) => {
  res.json(config);
});

app.listen(PORT, '0.0.0.0', () => {
  console.log(`Server is running on port ${PORT}`);
});
