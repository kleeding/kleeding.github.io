const HASH_ALGORITHM = "SHA-256";

export async function createSeed(timeBucket) {
  if (!Number.isSafeInteger(timeBucket)) {
    throw new TypeError("Time bucket must be a valid safe integer in seconds.");
  }

  const subtleCrypto = globalThis.crypto?.subtle;

  if (!subtleCrypto?.digest) {
    throw new Error("Web Crypto API is unavailable. Use HTTPS or localhost");
  }

  const encodedTimestamp = new TextEncoder().encode(String(timeBucket));

  const hashBuffer = await subtleCrypto.digest(
    HASH_ALGORITHM,
    encodedTimestamp,
  );

  const hashBytes = new Uint8Array(hashBuffer);

  const hashHex = Array.from(hashBytes)
    .map((byte) => byte.toString(16).padStart(2, "0"))
    .join("");

  return BigInt(`0x${hashHex}`).toString(10);
}
