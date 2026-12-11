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

  it("never overlaps batches and stops scheduling", async () => {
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
    await stopped;
    expect(scheduler.status().running).toBe(false);
    expect(scheduler.status().completed).toBe(1);
    await vi.advanceTimersByTimeAsync(90_000);
    expect(runBatch).toHaveBeenCalledTimes(1);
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
});
