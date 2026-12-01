export const ALLOWED_TIME_SLOTS = [
  "Morning",
  "After breakfast",
  "After lunch",
  "After dinner",
];

export const isValidDate = (date) => {
  if (typeof date !== "string") return false;

  const datePattern = /^\d{4}-\d{2}-\d{2}$/;

  if (!datePattern.test(date)) return false;

  const parsedDate = new Date(`${date}T00:00:00.000Z`);

  return (
    !Number.isNaN(parsedDate.getTime()) &&
    parsedDate.toISOString().slice(0, 10) === date
  );
};

export const validateReadingInput = ({
  reading_date,
  time_slot,
  value,
}) => {
  // Required fields
  if (
    !reading_date ||
    !time_slot ||
    value === undefined ||
    value === null
  ) {
    return "Reading date, time slot and value are required.";
  }

  // Date validation
  if (!isValidDate(reading_date)) {
    return "Please provide a valid date in YYYY-MM-DD format.";
  }

  // Time slot validation
  if (!ALLOWED_TIME_SLOTS.includes(time_slot)) {
    return "Invalid time slot.";
  }

  // Glucose value validation
  if (!Number.isInteger(value) || value < 40 || value > 600) {
    return "Glucose value must be an integer between 40 and 600.";
  }

  return null;
};
