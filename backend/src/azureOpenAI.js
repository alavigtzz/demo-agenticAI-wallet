import 'dotenv/config';
import { AzureOpenAI } from "openai";

const apiKey = process.env.AZURE_OPENAI_API_KEY;
const apiVersion = process.env.AZURE_OPENAI_API_VERSION || "2024-04-01-preview";
const endpoint = process.env.AZURE_OPENAI_ENDPOINT;
const deployment = process.env.AZURE_OPENAI_DEPLOYMENT || "gpt-4o";

const options = { endpoint, apiKey, deployment, apiVersion };

export const azureOpenAIClient = new AzureOpenAI(options);
