// Isolated scheduling primitive. No startup hook, credentials or provider imports.
export interface SchedulerOptions {
  enabled?: boolean;
  runBatch: () => Promise<void>;
}

export function createFulfillmentScheduler(options: SchedulerOptions) {
  let timer: ReturnType<typeof setTimeout> | undefined;
  let running = false;
  let active = false;
  let failures = 0;
  let lastSuccess: number | null = null;
  let lastAttempt: number | null = null;
  let completed = 0;
  let failed = 0;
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
    try {
      await options.runBatch();
      completed++;
      failures = 0;
      lastSuccess = Date.now();
    } catch {
      failed++;
      failures = Math.min(failures + 1, 4);
    } finally {
      running = false;
      schedule(Math.min(300_000, 30_000 * 2 ** failures));
    }
  }

  return {
    start() {
      if (options.enabled !== true || active || running) return false;
      active = true;
      schedule(0);
      return true;
    },
    async stop() {
      active = false;
      clearTimeout(timer);
      await inFlight;
    },
    status() {
      return { active, running, failures, lastSuccess, lastAttempt, completed, failed };
    },
  };
}
