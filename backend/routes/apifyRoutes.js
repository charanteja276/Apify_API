// backend/routes/apifyRoutes.js
import express from 'express';
import {
  runActor
} from '../controllers/apifyController.js';
import { getMyActors } from '../controllers/apifyController.js';

const router = express.Router();

router.post('/actors', getMyActors); // Requires API key in body
//router.post('/schema', getActorSchema); // Requires API key + actorId
router.post('/run', runActor); // Requires API key + actorId + input

export default router;
