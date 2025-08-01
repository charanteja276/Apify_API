// backend/utils/apifyClient.js
import axios from 'axios';

export const getActors = async (apiKey) => {
  const url = `https://api.apify.com/v2/acts?token=${apiKey}`;
  const response = await axios.get(url);
  return response.data;
};

export const getInputSchema = async (apiKey, actorId) => {
  const url = `https://api.apify.com/v2/acts/${actorId}/input-schema`;
  const response = await axios.get(url, {
    headers: { Authorization: `Bearer ${apiKey}` }
  });
  return response.data;
};

export const runActorOnce = async (apiKey, actorId, input) => {
  const runUrl = `https://api.apify.com/v2/acts/${actorId}/runs?token=${apiKey}`;
  const runRes = await axios.post(runUrl, input, {
    headers: { 'Content-Type': 'application/json' }
  });

  const runId = runRes.data.id;

  // Poll the run status
  while (true) {
    await new Promise((res) => setTimeout(res, 2000));
    const statusRes = await axios.get(`https://api.apify.com/v2/actor-runs/${runId}?token=${apiKey}`);
    const status = statusRes.data.status;

    if (status === 'SUCCEEDED') {
      const datasetId = statusRes.data.defaultDatasetId;
      const data = await axios.get(`https://api.apify.com/v2/datasets/${datasetId}/items?token=${apiKey}`);
      return { status: 'SUCCEEDED', result: data.data };
    }

    if (status === 'FAILED' || status === 'ABORTED') {
      throw new Error('Actor run failed or was aborted.');
    }
  }
};
