// Startup checks for settings the server cannot run without.
export function validateServerConfig(config) {
  if (!config.security.apiToken || config.security.apiToken.length < 24) {
    throw new Error('API_TOKEN must contain at least 24 characters');
  }
  if (!Number.isInteger(config.server.port) || config.server.port < 0 || config.server.port > 65535) {
    throw new Error('Invalid PORT');
  }
}
