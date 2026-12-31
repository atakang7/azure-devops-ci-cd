import config from '../config/config.js';
import fs from 'node:fs';
import { Types } from 'mongoose';
import Apps from '../models/appsModel.js';
import Foods from '../models/foodsModel.js';
import {
  createAssistantClient,
  transcribeAudio,
  getAssistantReply,
} from '../apis/services/assistant.js';
import { buildAssistantPrompt } from '../apis/services/assistantPrompt.js';


export const getChatbotResponse = async (req, res) => {
  const mp3FilePath = req.file?.path;
  if (!mp3FilePath) {
    return res.status(400).json({ message: 'No audio file uploaded' });
  }
  if (!config.openApi.OPEN_API_KEY) {
    await fs.promises.rm(mp3FilePath, { force: true });
    return res.status(503).json({ message: 'Speech transcription is not configured' });
  }
  if (!Types.ObjectId.isValid(req.body.hotelId)) {
    await fs.promises.rm(mp3FilePath, { force: true });
    return res.status(400).json({ message: 'hotelId must be a valid object ID' });
  }
  try {
    const openai = createAssistantClient(config.openApi.OPEN_API_KEY);
    const query = await transcribeAudio(openai, mp3FilePath);

    const objectId = new Types.ObjectId(req.body.hotelId)
  
    // Get Hotel related resources Apps and Foods
    const apps = await Apps.find({ hotel: objectId });
    const foods = await Foods.find({ hotel: objectId });
    const foodNames = foods.map(food => food.name);
    const appNames = apps.map(app => app.name);

    const prompt = buildAssistantPrompt(foodNames, appNames, req.body.history);

    // Get chatbot response
    const answer = await getAssistantReply(openai, prompt, query);
 
    res.status(200).json({ answer });
  } catch (error) {
    console.error('Error:', error);
    res.status(502).json({ message: 'Speech service unavailable' });
  } finally {
    await fs.promises.rm(mp3FilePath, { force: true });
  }
};

