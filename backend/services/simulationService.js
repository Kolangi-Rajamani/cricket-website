import { getMatchById, simulateLiveBall } from './dataService.js';

const activeSimulators = new Map();
const startingSimulations = new Map();
const SIMULATION_INTERVAL_MS = 4500;

export const isSimulationActive = (matchId) => activeSimulators.has(matchId);

export const stopSimulation = (matchId) => {
  const simulation = activeSimulators.get(matchId);
  if (!simulation) return false;

  clearTimeout(simulation.timeout);
  activeSimulators.delete(matchId);
  return true;
};

export const stopAllSimulations = () => {
  for (const matchId of activeSimulators.keys()) {
    stopSimulation(matchId);
  }
};

const startSimulation = async (matchId) => {
  const match = await getMatchById(matchId);
  if (!match || match.status !== 'LIVE') {
    throw new Error('Match is not LIVE or not found');
  }

  const simulation = { timeout: null };
  activeSimulators.set(matchId, simulation);

  const simulateNextBall = async () => {
    if (activeSimulators.get(matchId) !== simulation) return;

    try {
      const currentMatch = await getMatchById(matchId);
      if (activeSimulators.get(matchId) !== simulation) return;
      if (!currentMatch || currentMatch.status !== 'LIVE') {
        stopSimulation(matchId);
        return;
      }
      await simulateLiveBall(matchId);
      if (activeSimulators.get(matchId) === simulation) {
        simulation.timeout = setTimeout(simulateNextBall, SIMULATION_INTERVAL_MS);
      }
    } catch (error) {
      console.error(`Simulation loop failed for match ${matchId}:`, error);
      stopSimulation(matchId);
    }
  };

  simulation.timeout = setTimeout(simulateNextBall, SIMULATION_INTERVAL_MS);
  return true;
};

export const toggleSimulation = async (matchId) => {
  if (stopSimulation(matchId)) return false;

  const pendingStart = startingSimulations.get(matchId);
  if (pendingStart) return pendingStart;

  const startPromise = startSimulation(matchId);
  startingSimulations.set(matchId, startPromise);
  try {
    return await startPromise;
  } finally {
    startingSimulations.delete(matchId);
  }
};
