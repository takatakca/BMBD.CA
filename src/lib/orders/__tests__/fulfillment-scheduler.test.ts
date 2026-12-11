import { afterEach, describe, expect, it, vi } from "vitest";
import { createFulfillmentScheduler } from "../fulfillment-scheduler.server";

afterEach(() => {
  vi.clearAllTimers();
  vi.useRealTimers();
});

describe("isolated fulfillment scheduler", () => {
  it("is disabled by default", async () => {
    vi.useFakeTimers();
    const runBatch = vi.fn(async () => {});
    const scheduler = createFulfillmentScheduler({ runBatch });
    expect(scheduler.start()).toBe(false);
    await vi.advanceTimersByTimeAsync(60_000);
    expect(runBatch).not.toHaveBeenCalled();
  });

  it("never overlaps batches and drains the active batch on stop", async () => {
    vi.useFakeTimers();
    let release!: () => void;
    const runBatch = vi.fn(() => new Promise<void>((resolve) => (release = resolve)));
    const scheduler = createFulfillmentScheduler({ enabled: true, runBatch });
    expect(scheduler.start()).toBe(true);
    expect(scheduler.start()).toBe(false);
    await vi.advanceTimersByTimeAsync(90_000);
    expect(runBatch).toHaveBeenCalledTimes(1);
    const stopped = scheduler.stop();
    expect(scheduler.status().running).toBe(true);
    release();
    await expect(stopped).resolves.toBe(true);
    expect(scheduler.status().running).toBe(false);
    expect(scheduler.status().completed).toBe(1);
    await vi.advanceTimersByTimeAsync(90_000);
    expect(runBatch).toHaveBeenCalledTimes(1);
  });

  it("reports aggregate queue metrics and heartbeat", async () => {
    vi.useFakeTimers();
    const scheduler = createFulfillmentScheduler({
      enabled: true,
      runBatch: async () => ({
        claimed: 4,
        done: 2,
        retry: 1,
        manualReview: 1,
        quarantinedPrints: 1,
        oldestDueAgeMs: 12_500,
      }),
    });
    scheduler.start();
    await vi.advanceTimersByTimeAsync(0);
    expect(scheduler.status()).toMatchObject({
      claimed: 4,
      done: 2,
      retry: 1,
      manualReview: 1,
      quarantinedPrints: 1,
      oldestDueAgeMs: 12_500,
      completed: 1,
    });
    expect(scheduler.status().heartbeatAt).not.toBeNull();
    await scheduler.stop();
  });

  it("bounds graceful stop if a provider batch never resolves", async () => {
    vi.useFakeTimers();
    const runBatch = vi.fn(() => new Promise<void>(() => {}));
    const scheduler = createFulfillmentScheduler({ enabled: true, runBatch });
    scheduler.start();
    await vi.advanceTimersByTimeAsync(0);
    const stopped = scheduler.stop(5_000);
    await vi.advanceTimersByTimeAsync(5_000);
    await expect(stopped).resolves.toBe(false);
    expect(scheduler.status().active).toBe(false);
    expect(scheduler.status().running).toBe(true);
  });

  it("backs off after failure and resets after success", async () => {
    vi.useFakeTimers();
    const runBatch = vi.fn(async () => {});
    runBatch.mockRejectedValueOnce(new Error("offline"));
    const scheduler = createFulfillmentScheduler({ enabled: true, runBatch });
    scheduler.start();
    await vi.advanceTimersByTimeAsync(0);
    expect(scheduler.status().failures).toBe(1);
    expect(scheduler.status().failed).toBe(1);
    expect(scheduler.status().lastAttempt).not.toBeNull();
    await vi.advanceTimersByTimeAsync(59_999);
    expect(runBatch).toHaveBeenCalledTimes(1);
    await vi.advanceTimersByTimeAsync(1);
    expect(runBatch).toHaveBeenCalledTimes(2);
    expect(scheduler.status().failures).toBe(0);
    expect(scheduler.status().lastSuccess).not.toBeNull();
    expect(scheduler.status().completed).toBe(1);
    await scheduler.stop();
  });

  it("aggregates queue metrics from simulated batches", async () => {
    vi.useFakeTimers();
    const runBatch = vi.fn(async () => ({
      claimed: 3,
      done: 1,
      retry: 1,
      manualReview: 1,
      quarantinedPrints: 2,
      oldestDueAgeMs: 120_000,
      queueDue: 4,
      queueRunning: 2,
      queueFailed: 1,
    }));
    const scheduler = createFulfillmentScheduler({ enabled: true, runBatch });
    scheduler.start();
    await vi.advanceTimersByTimeAsync(30_000);
    expect(scheduler.status()).toMatchObject({
      claimed: 6,
      done: 2,
      retry: 2,
      manualReview: 2,
      quarantinedPrints: 4,
      oldestDueAgeMs: 120_000,
      queueDue: 8,
      queueRunning: 4,
      queueFailed: 2,
    });
    expect(scheduler.status().heartbeatAt).not.toBeNull();
    await scheduler.stop();
  });

  it("reports an undrained batch without starting another", async () => {
    vi.useFakeTimers();
    let release!: () => void;
    const runBatch = vi.fn(() => new Promise<void>((resolve) => (release = resolve)));
    const scheduler = createFulfillmentScheduler({ enabled: true, runBatch });
    scheduler.start();
    await vi.advanceTimersByTimeAsync(0);
    const stopped = scheduler.stop(100);
    await vi.advanceTimersByTimeAsync(100);
    expect(await stopped).toBe(false);
    expect(scheduler.start()).toBe(false);
    release();
    await vi.advanceTimersByTimeAsync(60_000);
    expect(runBatch).toHaveBeenCalledTimes(1);
  });
});
