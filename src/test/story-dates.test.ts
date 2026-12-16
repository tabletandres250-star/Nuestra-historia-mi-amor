import { describe, expect, it } from "vitest";

import { timeUntil2027 } from "@/components/love/Finale";
import { daysSince } from "@/components/love/Timeline";
import { storyStart } from "@/content/story";

describe("story dates", () => {
  it("counts the story from May 1, 2026", () => {
    expect(storyStart).toEqual({ year: 2026, month: 5, day: 1 });
    expect(daysSince(storyStart, new Date(2026, 4, 1, 15))).toBe(0);
    expect(daysSince(storyStart, new Date(2026, 11, 31, 23))).toBe(244);
    expect(daysSince(storyStart, new Date(2026, 3, 30))).toBeNull();
  });

  it("counts down to midnight on January 1, 2027 and then stops", () => {
    expect(timeUntil2027(new Date(2026, 11, 31, 23, 59, 50))).toMatchObject({
      arrived: false, days: 0, hours: 0, minutes: 0, seconds: 10,
    });
    expect(timeUntil2027(new Date(2027, 0, 1, 0, 0, 1)).arrived).toBe(true);
  });
});