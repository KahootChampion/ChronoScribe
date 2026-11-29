function addMinutes(date, minutesToAdd) {
  if (minutesToAdd < 0) {
    throw new Error("You can not add negative minutes");
  }
  return new Date(date.getTime() + minutesToAdd * 60_000);
}

function addHours(date, hoursToAdd) {
  if (hoursToAdd < 0) {
    throw new Error("You can not add negative hours");
  }
  return new Date(date.getTime() + hoursToAdd * 360_0000);
}

function convertDateToTime(date) {
  return date.toLocaleTimeString("en-US", {
    hour: "numeric",
    minute: "2-digit",
    hour12: true,
  });
}

export { addMinutes, addHours, convertDateToTime };
