import express from 'express';
import { getMatches, getMatchById, liveEvents, simulateLiveBall } from '../services/dataService.js';
import {
  isSimulationActive,
  toggleSimulation,
} from '../services/simulationService.js';

const router = express.Router();

const getDemoMatch = async (id) => {
  const match = await getMatchById(id);
  return match?.isDemo ? match : null;
};

router.post('/:id/simulate-ball', async (req, res) => {
  try {
    const match = await getDemoMatch(req.params.id);
    if (!match) {
      return res.status(404).json({ success: false, message: 'Demo match not found' });
    }

    const result = await simulateLiveBall(req.params.id);
    if (!result) {
      return res.status(400).json({ success: false, message: 'Demo match is not LIVE' });
    }
    return res.json({ success: true, data: result, message: 'Simulated 1 ball live' });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
});

router.post('/:id/simulation', async (req, res) => {
  try {
    const match = await getDemoMatch(req.params.id);
    if (!match) {
      return res.status(404).json({ success: false, message: 'Demo match not found' });
    }

    const isSimulating = await toggleSimulation(req.params.id);
    return res.json({
      success: true,
      isSimulating,
      message: isSimulating ? 'Demo simulation started' : 'Demo simulation stopped',
    });
  } catch (error) {
    return res.status(400).json({ success: false, message: error.message });
  }
});

router.get('/:id/simulation-status', async (req, res) => {
  try {
    const match = await getDemoMatch(req.params.id);
    if (!match) {
      return res.status(404).json({ success: false, message: 'Demo match not found' });
    }
    return res.json({ success: true, isSimulating: isSimulationActive(req.params.id) });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
});

// GET all matches or by status query (?status=LIVE, ?status=UPCOMING, ?status=COMPLETED)
router.get('/', async (req, res) => {
  try {
    const { status } = req.query;
    const matches = await getMatches(status);
    res.json({ success: true, count: matches.length, data: matches });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// GET match by id
router.get('/:id', async (req, res) => {
  try {
    const match = await getMatchById(req.params.id);
    if (!match) return res.status(404).json({ success: false, message: 'Match not found' });
    res.json({ success: true, data: match });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// Server-Sent Events (SSE) for Live Match Updates!
router.get('/:id/live-stream', (req, res) => {
  const matchId = req.params.id;

  res.setHeader('Content-Type', 'text/event-stream');
  res.setHeader('Cache-Control', 'no-cache');
  res.setHeader('Connection', 'keep-alive');
  res.flushHeaders?.();

  const sendUpdate = async (eventData) => {
    try {
      const match = await getMatchById(matchId);
      res.write(`data: ${JSON.stringify({ type: 'UPDATE', data: match, event: eventData })}\n\n`);
    } catch (e) {}
  };

  liveEvents.on('match-updated', sendUpdate);

  // Initial push
  getMatchById(matchId).then(match => {
    if (match) {
      res.write(`data: ${JSON.stringify({ type: 'INIT', data: match })}\n\n`);
    }
  });

  req.on('close', () => {
    liveEvents.off('match-updated', sendUpdate);
  });
});

export default router;
