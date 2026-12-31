import fs from 'node:fs';
import OpenAI from 'openai';

// OpenAI-backed hotel TV assistant: speech-to-text and the chat reply.

export function createAssistantClient(apiKey) {
  return new OpenAI({ apiKey });
}

// Transcribe an uploaded audio file to plain text (Whisper).
export async function transcribeAudio(openai, filePath) {
  return openai.audio.transcriptions.create({
    file: fs.createReadStream(filePath),
    model: 'whisper-1',
    response_format: 'text',
  });
}

// Ask the chat model for a JSON-formatted reply; returns the raw message content.
export async function getAssistantReply(openai, prompt, query) {
  const chatResponse = await openai.chat.completions.create({
    model: 'gpt-4o',
    messages: [
      { role: 'system', content: prompt },
      { role: 'user', content: query },
    ],
  });

  return chatResponse.choices[0].message.content;
}
