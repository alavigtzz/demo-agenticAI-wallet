import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import multer from 'multer';
import { parse } from 'csv-parse/sync';
import { azureOpenAIClient } from './azureOpenAI.js';
import fs from 'fs';

const app = express();
const upload = multer({ dest: 'uploads/' });


app.use(cors());
app.use(express.json());

// Endpoint para subir CSV y procesar
app.post('/api/upload', upload.single('file'), async (req, res) => {
  try {
    const filePath = req.file.path;
    const csvData = fs.readFileSync(filePath);
    const records = parse(csvData, { columns: true });
    // Aquí puedes procesar los datos y generar insights
    // Ejemplo: gasto mensual, diario, por categoría, etc.
    // Luego, puedes enviar los datos a OpenAI para análisis avanzado
    const prompt = `Analiza los siguientes movimientos financieros y genera insights: ${JSON.stringify(records)}`;
    const completion = await azureOpenAIClient.chat.completions.create({
      messages: [{ role: 'user', content: prompt }]
    });
    fs.unlinkSync(filePath); // Borra el archivo temporal
    res.json({ insights: completion.choices[0].message.content });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.listen(3001, () => {
  console.log('API backend escuchando en http://localhost:3001');
});
