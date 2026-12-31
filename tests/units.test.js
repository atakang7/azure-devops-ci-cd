import { describe, it, expect } from 'vitest';
import { buildAssistantPrompt } from '../apis/services/assistantPrompt.js';
import { validateServerConfig } from '../config/validate.js';
import { notFound, errorHandler } from '../apis/middleware/errorHandlers.js';

const fakeRes = () => {
  const res = { statusCode: 0, body: undefined };
  res.status = (code) => { res.statusCode = code; return res; };
  res.json = (body) => { res.body = body; return res; };
  return res;
};

describe('assistant prompt', () => {
  it('lists foods and apps and truncates history to 4000 characters', () => {
    const prompt = buildAssistantPrompt(['Pizza'], ['Netflix'], 'h'.repeat(5000));
    expect(prompt).toContain(JSON.stringify(['Pizza'], null, 2));
    expect(prompt).toContain(JSON.stringify(['Netflix'], null, 2));
    expect(prompt).toContain('System: ' + 'h'.repeat(4000) + '\n');
    expect(prompt).not.toContain('h'.repeat(4001));
  });

  it('treats missing history as empty', () => {
    expect(buildAssistantPrompt([], [], undefined)).toContain('System: \n');
  });
});

describe('server config validation', () => {
  const valid = { security: { apiToken: 'x'.repeat(24) }, server: { port: 3000 } };

  it('accepts a 24+ character token and a valid port', () => {
    expect(() => validateServerConfig(valid)).not.toThrow();
  });

  it('rejects short tokens and invalid ports', () => {
    expect(() => validateServerConfig({ ...valid, security: { apiToken: 'short' } }))
      .toThrow('API_TOKEN must contain at least 24 characters');
    expect(() => validateServerConfig({ ...valid, server: { port: 70000 } })).toThrow('Invalid PORT');
    expect(() => validateServerConfig({ ...valid, server: { port: NaN } })).toThrow('Invalid PORT');
  });
});

describe('error handlers', () => {
  it('answers unknown routes with JSON 404', () => {
    const res = fakeRes();
    notFound({}, res);
    expect(res.statusCode).toBe(404);
    expect(res.body).toEqual({ message: 'Route not found' });
  });

  it('exposes client error messages but hides server errors', () => {
    const quiet = console.error;
    console.error = () => {};
    try {
      const client = fakeRes();
      errorHandler(Object.assign(new Error('bad input'), { status: 400 }), {}, client, () => {});
      expect(client.statusCode).toBe(400);
      expect(client.body).toEqual({ message: 'bad input' });

      const server = fakeRes();
      errorHandler(new Error('db down'), {}, server, () => {});
      expect(server.statusCode).toBe(500);
      expect(server.body).toEqual({ message: 'Internal server error' });
    } finally {
      console.error = quiet;
    }
    expect(errorHandler.length).toBe(4);
  });
});
