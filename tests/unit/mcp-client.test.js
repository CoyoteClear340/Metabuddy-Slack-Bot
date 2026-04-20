const { retry } = require("../../src/utils/retry");

describe("Retry utility", () => {
  it("retries until success", async () => {
    let count = 0;
    const result = await retry(
      async () => {
        count += 1;
        if (count < 2) throw new Error("retry");
        return "ok";
      },
      3,
      1,
      1,
    );

    expect(result).toBe("ok");
    expect(count).toBe(2);
  });

  it("throws after max attempts", async () => {
    await expect(
      retry(
        async () => {
          throw new Error("fail");
        },
        2,
        1,
        1,
      ),
    ).rejects.toThrow("fail");
  });
});
