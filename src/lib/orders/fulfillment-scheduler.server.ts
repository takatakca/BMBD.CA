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

  function schedule(delay: number) {
    if (active) timer = setTimeout(() => void tick(), delay);
  }

  async function tick() {
    if (!active || running) return;
    running = true;
    try {
      await options.runBatch();
      failures = 0;
      lastSuccess = Date.now();
    } catch {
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
    stop() {
      active = false;
      clearTimeout(timer);
    },
    status() {
      return { active, running, failures, lastSuccess };
    },
  };
}
