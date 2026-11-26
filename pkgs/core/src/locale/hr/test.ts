import { describe, expect, it } from "vitest";
import { format } from "../../format/index.ts";
import { parse } from "../../parse/index.ts";
import { hr } from "./index.ts";

describe("hr locale", () => {
  const reference = new Date(2024, 0, 1);

  describe.each(["MMM", "MMMM", "MMMMM", "LLL", "LLLL", "LLLLL"])(
    "month token %s",
    (token) => {
      it.each(Array.from({ length: 12 }, (_, month) => month))(
        "round-trips month %i",
        (month) => {
          const date = new Date(2024, month, 16);
          const pattern = `d ${token} yyyy`;
          const text = format(date, pattern, { locale: hr });

          expect(parse(text, pattern, reference, { locale: hr })).toEqual(date);
        },
      );
    },
  );

  it.each([7, 9])("parses a long formatted date in month %i", (month) => {
    const date = new Date(2024, month, 16);
    const text = format(date, "PPP", { locale: hr });

    expect(parse(text, "PPP", reference, { locale: hr })).toEqual(date);
    expect(parse(text.toUpperCase(), "PPP", reference, { locale: hr })).toEqual(
      date,
    );
  });

  it.each([
    ["kolovoza", 7],
    ["listopada", 9],
  ] as const)("consumes the complete month name %s", (name, month) => {
    expect(hr.match.month(`${name} 2024`, { width: "wide" })).toEqual({
      value: month,
      rest: " 2024",
    });
  });
});
