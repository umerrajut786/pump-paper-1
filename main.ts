// Balanced flow-momentum bot for make.fun's "Pump.fun 6h Free Paper Replay: Top 10 Bots Share $2 (Dec 13)" bounty.
// The grader runs `node /bot/main.ts`; the strategy lives in strategy.ts and the
// protocol shim is the kit's sdk/ts/makefun-bot.ts, vendored byte for byte.
// This variant's tuning is the parameter set below; see README.md for the idea.
// Revision: paper-only, zero-fee entry; balanced flow parameters reviewed before submission.
// Entry discipline: one buy per batch, so a single strong flow signal cannot
// concentrate the whole paper stake in one token before exits are evaluated.

import { runBot } from './vendor/makefun-bot.ts';
import { createStrategy, DEFAULT_PARAMS } from './strategy.ts';

await runBot(createStrategy({
  ...DEFAULT_PARAMS,
  stakeSol: 0.02,
  minReserveSol: 2,
  maxReserveSol: 30,
  minAgeSec: 30,
  maxAgeSec: 1800,
  windowSec: 300,
  minBuyers: 15,
  maxBuyers: 60,
  minTrades: 30,
  minFlowRatio: 2.5,
  minFlowBuySol: 0.5,
  maxSellShare: 0.25,
  minMomentum: 0.02,
  maxMomentum: 0.4,
  takeProfit: 0.4,
  stopLoss: 0.12,
  trailArm: 0.2,
  trailDrop: 0.12,
  maxHoldSec: 1200,
  scratchAfterSec: 420,
  inactivitySec: 300,
  buySlippageBps: 1000,
  maxBuysPerBatch: 1,
}));
