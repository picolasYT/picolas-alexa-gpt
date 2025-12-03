import express from "express";
import fetch from "node-fetch";
import bodyParser from "body-parser";

const app = express();
app.use(bodyParser.json());

// NO PONGAS TU API EN EL CÓDIGO
const OPENAI_KEY = process.env.OPENAI_KEY;

app.post("/alexa", async (req, res) => {
  try {
    const intent = req.body.request.intent;
    const userText = intent.slots.texto.value;

    const response = await fetch("https://api.openai.com/v1/chat/completions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${OPENAI_KEY}`
      },
      body: JSON.stringify({
        model: "gpt-4o-mini",
        messages: [
          { role: "system", content: "Eres un asistente claro y natural para Alexa en español argentino." },
          { role: "user", content: userText }
        ]
      })
    });

    const data = await response.json();
    const reply = data.choices[0].message.content;

    return res.json({
      version: "1.0",
      response: {
        outputSpeech: {
          type: "PlainText",
          text: reply
        },
        shouldEndSession: false
      }
    });

  } catch (err) {
    return res.json({
      version: "1.0",
      response: {
        outputSpeech: { type: "PlainText", text: "Hubo un error con el servidor." },
        shouldEndSession: true
      }
    });
  }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log("Servidor Alexa GPT activo"));
