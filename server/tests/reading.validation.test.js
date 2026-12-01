import { describe, it } from "node:test";
import assert from "node:assert/strict";

import {
  validateReadingInput,
  isValidDate,
} from "../src/utils/reading.validation.js";

describe("Reading input validation", () => {
  const validReading = {
    reading_date: "2026-11-30",
    time_slot: "Morning",
    value: 100,
  };

  it("accepts a valid reading", () => {
    assert.equal(validateReadingInput(validReading), null);
  });

  it("rejects missing required fields", () => {
    assert.equal(
      validateReadingInput({}),
      "Reading date, time slot and value are required."
    );
  });

  it("rejects an invalid date format", () => {
    assert.equal(
      isValidDate("30-11-2026"),
      false
    );
  });

  it("rejects an impossible calendar date", () => {
    assert.equal(
      isValidDate("2026-02-30"),
      false
    );
  });

  it("accepts a valid calendar date", () => {
    assert.equal(
      isValidDate("2026-11-30"),
      true
    );
  });

  it("rejects an invalid time slot", () => {
    assert.equal(
      validateReadingInput({
        ...validReading,
        time_slot: "Afternoon",
      }),
      "Invalid time slot."
    );
  });

  it("accepts the minimum glucose value of 40", () => {
    assert.equal(
      validateReadingInput({ ...validReading, value: 40 }),
      null
    );
  });

  it("accepts the maximum glucose value of 600", () => {
    assert.equal(
      validateReadingInput({ ...validReading, value: 600 }),
      null
    );
  });

  it("rejects glucose values below 40", () => {
    assert.notEqual(
      validateReadingInput({ ...validReading, value: 39 }),
      null
    );
  });

  it("rejects glucose values above 600", () => {
    assert.notEqual(
      validateReadingInput({ ...validReading, value: 601 }),
      null
    );
  });

  it("rejects decimal glucose values", () => {
    assert.notEqual(
      validateReadingInput({ ...validReading, value: 100.5 }),
      null
    );
  });

  it("rejects string glucose values", () => {
    assert.notEqual(
      validateReadingInput({ ...validReading, value: "100" }),
      null
    );
  });
});
