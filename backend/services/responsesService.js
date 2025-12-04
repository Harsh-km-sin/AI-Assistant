const OpenAI = require('openai');
const fs = require('fs');
const path = require('path');

// ✅ FIX: Load environment variables
require('dotenv').config({ path: path.join(__dirname, '..', '.env') });

const openai = new OpenAI({
    apiKey: process.env.OPENAI_API_KEY,
});

// ✅ FIX: Add validation
const PROMPT_ID = process.env.PROMPT_ID;
const BASE_VECTOR_STORE_ID = process.env.VECTOR_STORE_ID;
const VERSION = process.env.VERSION;

// ✅ FIX: Validate required environment variables
if (!PROMPT_ID) {
    throw new Error('PROMPT_ID is not defined in .env file');
}
if (!BASE_VECTOR_STORE_ID) {
    throw new Error('VECTOR_STORE_ID is not defined in .env file');
}
if (!VERSION) {
    throw new Error('VERSION is not defined in .env file');
}
if (!process.env.OPENAI_API_KEY) {
    throw new Error('OPENAI_API_KEY is not defined in .env file');
}

/**
 * Save raw AI response to a timestamped log file
 */
function saveRawResponse(outputText) {
    try {
        // Create logs directory if it doesn't exist
        const logsDir = path.join(__dirname, '../logs');
        if (!fs.existsSync(logsDir)) {
            fs.mkdirSync(logsDir, { recursive: true });
        }

        // Generate timestamp filename
        const timestamp = new Date().toISOString().replace(/[:.]/g, '-');
        const filename = `response_${timestamp}.txt`;
        const filepath = path.join(logsDir, filename);

        // Write raw response to file
        fs.writeFile(filepath, outputText, 'utf8', (err) => {
            if (err) console.error('Error saving response:', err);
        });
    } catch (error) {
        console.error('Error saving raw response:', error);
    }
}

/**
 * Generate a response using the OpenAI Responses API (Prompt ID)
 * Simplified version - relies on Playground configuration
 * @param {Array} history - The conversation history
 * @param {Array} vectorStoreIds - Additional vector store IDs (e.g., for company PDF)
 */
async function generateResponse(history, vectorStoreIds = []) {
    try {
        const now = new Date();
        const currentDate = now.toISOString().slice(0, 10);              
        const currentTime = now.toTimeString().slice(0, 8);              

        // Add a metadata message at the end of the history
        const historyWithMeta = [
            ...history,
            {
                role: "user",
                content: [
                    "METADATA:",
                    `Current Date: ${currentDate}`,
                    `Current Time: ${currentTime}`,
                    "",
                    "Use this for any time-based reasoning (aging, due dates, deadlines, tax periods, etc.)",
                    "Do NOT mention this metadata explicitly in your answer."
                ].join("\n")
            }
        ];

        const requestConfig = {
            prompt: {
                id: PROMPT_ID,
                version: VERSION
            },
            input: historyWithMeta
        };

        if (vectorStoreIds.length > 0) {
            requestConfig.tools = [{
                type: "file_search",
                vector_store_ids: [...vectorStoreIds, BASE_VECTOR_STORE_ID]
            }];
        }

        const response = await openai.responses.create(requestConfig);

        const outputText =
            response.output_text ||
            response.choices?.[0]?.message?.content ||
            "";

        saveRawResponse(outputText);

        let writtenResponse = "";

        try {
            const parsedResponse = JSON.parse(outputText);
            writtenResponse =
                parsedResponse.WRITTEN_RESPONSE ||
                parsedResponse.written_response ||
                "";
        } catch (jsonError) {
            const writtenMatch = outputText.match(/WRITTEN_RESPONSE:\s*"((?:[^"\\]|\\.)*)"/);
            if (writtenMatch) {
                writtenResponse = writtenMatch[1]
                    .replace(/\\n/g, "\n")
                    .replace(/\\"/g, '"')
                    .replace(/\\\\/g, "\\");
            } else {
                writtenResponse = outputText;
            }
        }

        return {
            text: writtenResponse,
            voiceText: null,
            toolCalls: response.output_tools || []
        };

    } catch (error) {
        console.error("❌ Responses API Error:", error.message);
        throw error;
    }
}

/**
 * Create a vector store for a specific file (Company PDF)
 */
async function createSessionVectorStore(filePath) {
    try {
        const file = await openai.files.create({
            file: fs.createReadStream(filePath),
            purpose: "assistants",
        });

        const vectorStore = await openai.vectorStores.create({
            name: `Company PDF - ${path.basename(filePath)} - ${Date.now()}`,
            file_ids: [file.id]
        });


        // Wait for vector store to be ready
        if (vectorStore.status === 'in_progress') {
            let attempts = 0;
            const maxAttempts = 30; // 30 seconds max

            while (attempts < maxAttempts) {
                await new Promise(resolve => setTimeout(resolve, 1000));
                const updated = await openai.vectorStores.retrieve(vectorStore.id);

                if (updated.status === 'completed') {
                    break;
                }

                if (updated.status === 'failed') {
                    throw new Error('Vector store indexing failed');
                }

                attempts++;
            }
        }

        return vectorStore.id;
    } catch (error) {
        console.error('❌ Error creating vector store:', error);
        throw error;
    }
}

module.exports = {
    generateResponse,
    createSessionVectorStore
};