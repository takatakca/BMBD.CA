// Isolated scheduler primitive. No startup hook, credentials or provider imports.
export interface FulfillmentBatchMetrics {
  claimed: number;
  done: number;
  retry: number;
  manualReview: number;
  quarantinedPrints: number;
  oldestDueAgeMs?: number;
  queueDue?: number;
  queueRunning?: number;
  queueFailed?: number;
}

export interface SchedulerOptions {
  enabled?: boolean;
  runBatch: () => Promise<FulfillmentBatchMetrics | void>;
  intervalMs?: number;
  stopTimeoutMs?: number;
}

const count = (value: number) => (Number.isSafeInteger(value) && value >= 0 ? value : 0);

export function createFulfillmentScheduler(options: SchedulerOptions) {
  let timer: ReturnType<typeof setTimeout> | undefined;
  let running = false;
  let active = false;
  let failures = 0;
  let lastSuccess: number | null = null;
  let lastAttempt: number | null = null;
  let heartbeatAt: number | null = null;
  let completed = 0;
  let failed = 0;
  let claimed = 0;
  let done = 0;
  let retry = 0;
  let manualReview = 0;
  let quarantinedPrints = 0;
  let oldestDueAgeMs: number | null = null;
  let queueDue = 0;
  let queueRunning = 0;
  let queueFailed = 0;
  let inFlight: Promise<void> | undefined;

  function schedule(delay: number) {
    if (active) {
      timer = setTimeout(() => {
        inFlight = tick();
      }, delay);
    }
  }

  async function tick() {
    if (!active || running) return;
    running = true;
    lastAttempt = Date.now();
    heartbeatAt = lastAttempt;
    try {
      const metrics = await options.runBatch();
      if (metrics) {
        claimed += count(metrics.claimed);
        done += count(metrics.done);
        retry += count(metrics.retry);
        manualReview += count(metrics.manualReview);
        quarantinedPrints += count(metrics.quarantinedPrints);
        oldestDueAgeMs =
          metrics.oldestDueAgeMs === undefined ? oldestDueAgeMs : count(metrics.oldestDueAgeMs);
        queueDue = metrics.queueDue === undefined ? queueDue : count(metrics.queueDue);
        queueRunning =
          metrics.queueRunning === undefined ? queueRunning : count(metrics.queueRunning);
        queueFailed = metrics.queueFailed === undefined ? queueFailed : count(metrics.queueFailed);
      }
      completed++;
      failures = 0;
      lastSuccess = Date.now();
      heartbeatAt = lastSuccess;
    } catch {
      failed++;
      failures = Math.min(failures + 1, 4);
    } finally {
      running = false;
      schedule(Math.min(300_000, (options.intervalMs ?? 30_000) * 2 ** failures));
    }
  }

  return {
    start() {
      if (options.enabled !== true || active || running) return false;
      active = true;
      schedule(0);
      return true;
    },
    async stop(timeoutMs = options.stopTimeoutMs ?? 30_000) {
      active = false;
      clearTimeout(timer);
      if (!inFlight) return true;
      let timeout: ReturnType<typeof setTimeout> | undefined;
      const drained = await Promise.race([
        inFlight.then(() => true),
        new Promise<boolean>((resolve) => {
          timeout = setTimeout(() => resolve(false), Math.max(0, timeoutMs));
        }),
      ]);
      if (timeout) clearTimeout(timeout);
      return drained;
    },
    status() {
      return {
        active,
        running,
        failures,
        lastSuccess,
        lastAttempt,
        heartbeatAt,
        completed,
        failed,
        claimed,
        done,
        retry,
        manualReview,
        quarantinedPrints,
        oldestDueAgeMs,
        queueDue,
        queueRunning,
        queueFailed,
      };
    },
  };
}
