const OpenAI = require('openai');
const fs = require('fs');
const openai = new OpenAI({
    apiKey: process.env.OPENAI_API_KEY,
});

async function transcribeAudio(filePath) {
    try {
        const transcription = await openai.audio.transcriptions.create({
            file: fs.createReadStream(filePath),
            model: "whisper-1",
        });
        return transcription.text;
    } catch (error) {
        throw error;
    }
}

async function textToSpeech(text) {
    try {
        const mp3 = await openai.audio.speech.create({
            model: "tts-1-hd", // Upgraded to HD for better quality
            voice: "fable", // More expressive and natural, British-like tone
            input: text,
        });

        const buffer = Buffer.from(await mp3.arrayBuffer());
        return buffer;
    } catch (error) {
        throw error;
    }
}

module.exports = {
    transcribeAudio,
    textToSpeech
};