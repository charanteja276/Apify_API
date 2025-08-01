// backend/controllers/apifyController.js
import axios from 'axios';

// Get user's own actors (for selection dropdown)
export const getMyActors = async (req, res) => {
  const { apiKey } = req.body;
  try {
    const response = await axios.get('https://api.apify.com/v2/acts?owned=1', {
      headers: { Authorization: `Bearer ${apiKey}` }
    });
    res.json(response.data);
  } catch (err) {
    console.error('Actor fetch error:', err.response?.data || err.message);
    res.status(400).json({ error: 'Failed to fetch actors' });
  }
};

// Run actor directly with provided input (no schema fetching)
export const runActor = async (req, res) => {
  const { apiKey, actorId, input } = req.body;

  console.log('👉 API Key:', apiKey);
  console.log('🎯 Actor ID:', actorId);
  console.log('📦 Input:', JSON.stringify(input, null, 2));

  try {
    const response = await axios.post(
  `https://api.apify.com/v2/acts/${actorId}/runs`,
  input,
  {
    headers: {
      Authorization: `Bearer ${apiKey}`
    }
  }
);
;
    res.json(response.data);
  } catch (err) {
    console.error('❌ Run error:', err.response?.data || err.message);
    res.status(400).json({ error: err.response?.data || 'Actor run failed' });
  }
};

