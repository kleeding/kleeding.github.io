export function getTimeBucket(
  intervalInSeconds = 60 * 60,
  nowMilliseconds = Date.now(),
) {
  if (!Number.isSafeInteger(nowMilliseconds)) {
    throw new TypeError(
      "Timestamp must be a valid safe integer in milliseconds.",
    );
  }

  const timeBucket = Math.floor(nowMilliseconds / intervalInSeconds / 1000);

  return timeBucket * intervalInSeconds;
}
