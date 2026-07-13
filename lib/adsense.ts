const ADSENSE_CLIENT_ID_PATTERN = /^ca-pub-(\d{16})$/;

export function normalizeAdSenseClientId(value?: string) {
  const clientId = value?.trim();

  if (!clientId || !ADSENSE_CLIENT_ID_PATTERN.test(clientId)) {
    return null;
  }

  return clientId;
}

export function adsTxtRecord(value?: string) {
  const clientId = normalizeAdSenseClientId(value);

  if (!clientId) {
    return null;
  }

  const publisherId = clientId.replace(/^ca-/, "");

  return `google.com, ${publisherId}, DIRECT, f08c47fec0942fa0`;
}
