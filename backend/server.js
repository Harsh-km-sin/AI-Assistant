const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const multer = require('multer');
const path = require('path');
const fs = require('fs');
const WebSocket = require('ws');
const http = require('http');

// Load .env
dotenv.config({ path: path.join(__dirname, '.env') });

const app = express();
const PORT = process.env.PORT || 5000;

// ✅ FIX: Create HTTP server BEFORE using it
const server = http.createServer(app);

// ✅ FIX: Middleware MUST come first
const allowedOrigins = process.env.ALLOWED_ORIGINS
  ? process.env.ALLOWED_ORIGINS.split(',')
  : '*';

app.use(cors({ origin: allowedOrigins }));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Static files (AFTER middleware)
const distPath = path.join(__dirname, '..', 'frontend', 'dist');
app.use(express.static(distPath));
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

// File upload
const upload = multer({ dest: path.join(__dirname, 'uploads') });

// ✅ FIX: Import services ONCE (remove duplicate)
const { transcribeAudio, textToSpeech } = require('./services/openaiService');
const { generateResponse, createSessionVectorStore } = require('./services/responsesService');
const { createRealtimeSession, getRealtimeSession } = require('./services/realtimeService');

// In-Memory Session Store
const sessions = new Map();
const audioCache = new Map();

// ---------- ROUTES ----------

// Upload KB PDF (Global Knowledge Base)
// app.post('/api/upload-kb', upload.single('file'), async (req, res) => {
//   res.status(501).json({
//     message: 'Global KB management is now handled via OpenAI Playground Prompt ID.',
//   });
// });

// Upload Company PDF (Session Specific)
app.post('/api/upload-company', upload.single('file'), async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ error: 'No file uploaded' });
    }

    const sessionId = req.body.sessionId || `session_${Date.now()}`;

    const originalName = req.file.originalname.replace(/[^a-zA-Z0-9.-]/g, '_');
    const newPath = path.join(__dirname, 'uploads', originalName);

    fs.renameSync(req.file.path, newPath);

    const vectorStoreId = await createSessionVectorStore(newPath);

    let session = sessions.get(sessionId);
    if (!session) {
      session = { history: [], companyVectorStoreId: null, mode: 'responses' };
    }
    session.companyVectorStoreId = vectorStoreId;
    sessions.set(sessionId, session);

    // Clean up local file
    if (fs.existsSync(newPath)) fs.unlinkSync(newPath);

    res.json({
      message: 'Company PDF uploaded successfully',
      fileId: vectorStoreId,
      sessionId,
    });
  } catch (error) {
    console.error('Upload company error:', error);
    res.status(500).json({ error: 'Internal Server Error' });
  }
});

// Chat Endpoint - Routes to either Realtime or Responses API
app.post('/api/chat', upload.single('audio'), async (req, res) => {
  try {
    const { text, sessionId: clientSessionId, fileId, mode = 'responses' } = req.body;
    let userMessage = text;

    const sessionId = clientSessionId || `session_${Date.now()}`;

    // Handle Audio Input (Transcription)
    if (req.file) {
      const originalName = req.file.originalname;
      const extension = path.extname(originalName) || '.webm';
      const newPath = req.file.path + extension;
      fs.renameSync(req.file.path, newPath);

      try {
        userMessage = await transcribeAudio(newPath);
      } finally {
        if (fs.existsSync(newPath)) fs.unlinkSync(newPath);
      }
    }

    if (!userMessage) {
      return res.status(400).json({ error: 'No text or audio provided' });
    }

    // Retrieve Session
    let session = sessions.get(sessionId);
    if (!session) {
      session = { history: [], companyVectorStoreId: null, mode: 'responses' };
      sessions.set(sessionId, session);
    }

    // Update session with fileId if provided
    if (fileId) {
      session.companyVectorStoreId = fileId;
    }
    // Route based on mode
    if (mode === 'realtime') {
      return res.status(400).json({
        error: 'Realtime mode should use WebSocket connection',
        hint: 'Connect to ws://localhost:5000/realtime'
      });
    }

    // Responses API logic (for complex queries)
    session.history.push({ role: 'user', content: userMessage });

    const vectorStoreIds = [];
    if (session.companyVectorStoreId) {
      vectorStoreIds.push(session.companyVectorStoreId);
    }

    const { text: aiText, voiceText, toolCalls } = await generateResponse(
      session.history,
      vectorStoreIds
    );

    session.history.push({ role: 'assistant', content: aiText });

    let navigation = null;

    // Start generating audio immediately but don't wait for it
    let audioId = null;
    if (voiceText) {
      audioId = `audio_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;

      const audioPromise = textToSpeech(voiceText)
        .then(buffer => buffer.toString('base64'))
        .catch(err => {
          console.error("Async TTS generation failed:", err);
          return null;
        });

      audioCache.set(audioId, audioPromise);

      setTimeout(() => {
        if (audioCache.has(audioId)) {
          audioCache.delete(audioId);
        }
      }, 60000);
    }

    res.json({
      text: aiText,
      voiceText: voiceText,
      audioId: audioId,
      userTranscript: req.file ? userMessage : null,
      sessionId: sessionId,
      navigation: navigation,
      mode: 'responses'
    });

  } catch (error) {
    console.error('Chat endpoint error:', error.message || error);
    res.status(500).json({ error: 'Internal Server Error during chat processing.' });
  }
});

// TTS endpoint for cached audio
app.post('/api/tts', async (req, res) => {
  try {
    const { text, audioId } = req.body;

    let audioBase64 = null;

    if (audioId && audioCache.has(audioId)) {
      audioBase64 = await audioCache.get(audioId);
      audioCache.delete(audioId);
    }

    if (!audioBase64 && text) {
      let safeText = text;
      if (safeText.length > 4000) {
        safeText = safeText.substring(0, 4000) + '...';
      }
      const audioBuffer = await textToSpeech(safeText);
      audioBase64 = audioBuffer.toString('base64');
    }

    if (audioBase64) {
      res.json({ audio: audioBase64 });
    } else {
      res.status(404).json({ error: 'Audio not found or generation failed' });
    }

  } catch (error) {
    console.error('TTS error:', error);
    res.status(500).json({ error: 'Failed to generate audio' });
  }
});

// Get Session History
app.get('/api/session/:sessionId', (req, res) => {
  const session = sessions.get(req.params.sessionId);
  res.json({ history: session ? session.history : [] });
});

// ---------- WEBSOCKET FOR REALTIME API ----------

const wss = new WebSocket.Server({ server, path: '/realtime' });

wss.on('connection', async (ws, req) => {

  try {
    // Extract sessionId from query params
    const urlParams = new URLSearchParams(req.url.split('?')[1]);
    const sessionId = urlParams.get('sessionId') || `session_${Date.now()}`;

    // Get or create app session
    let appSession = sessions.get(sessionId);
    if (!appSession) {
      appSession = { history: [], companyVectorStoreId: null, mode: 'realtime' };
      sessions.set(sessionId, appSession);
    }

    // Get or create Realtime session
    let rtSession = getRealtimeSession(sessionId);
    if (!rtSession) {
      rtSession = await createRealtimeSession(sessionId, appSession.companyVectorStoreId);
    }
    // ========== Forward OpenAI Realtime events → Frontend ==========

    // Text streaming
    rtSession.on('response.text.delta', (event) => {
      const delta = event.delta || '';
      if (ws.readyState === WebSocket.OPEN && delta) {
        ws.send(JSON.stringify({ type: 'text_delta', delta }));
      }
    });

    rtSession.on('response.text.done', (event) => {
      let text = '';
      try {
        // Extract text from response
        const item = event.item || {};
        const content = item.content || [];
        const textContent = content.find(c => c.type === 'text');
        text = textContent?.text || '';
      } catch (e) {
        console.error('Error extracting text:', e);
      }

      if (ws.readyState === WebSocket.OPEN && text) {
        ws.send(JSON.stringify({ type: 'text_done', text }));
      }

      // Save to history
      if (text) {
        appSession.history.push({ role: 'assistant', content: text });
      }
    });

    // Audio streaming
    rtSession.on('response.audio.delta', (event) => {
      const base64 = event.delta;
      if (ws.readyState === WebSocket.OPEN && base64) {
        console.log('🔊 Streaming audio chunk from Realtime API (size:', base64.length, 'bytes)');
        ws.send(JSON.stringify({ type: 'audio_delta', delta: base64 }));
      }
    });

    rtSession.on('response.audio.done', (event) => {
      console.log('✅ Audio streaming completed from Realtime API');
      if (ws.readyState === WebSocket.OPEN) {
        ws.send(JSON.stringify({ type: 'audio_done' }));
      }
    });

    // Speech detection (VAD)
    rtSession.on('input_audio_buffer.speech_started', () => {
      console.log('🎤 User started speaking (detected by Realtime API VAD)');
      if (ws.readyState === WebSocket.OPEN) {
        ws.send(JSON.stringify({ type: 'speech_started' }));
      }
    });

    rtSession.on('input_audio_buffer.speech_stopped', () => {
      console.log('🔇 User stopped speaking (detected by Realtime API VAD)');
      if (ws.readyState === WebSocket.OPEN) {
        ws.send(JSON.stringify({ type: 'speech_stopped' }));
      }
    });

    // ========== Handle Tool Calls from Realtime ==========

    rtSession.on('response.function_call_arguments.done', async (event) => {
      try {
        const { name, call_id, arguments: argsJson } = event;
        const args = JSON.parse(argsJson || '{}');

        // Structured data tool (PDF brain integration)
        if (name === 'display_structured_data') {
          const { query } = args;

          // Notify frontend we're switching to detailed mode
          if (ws.readyState === WebSocket.OPEN) {
            ws.send(JSON.stringify({ type: 'switch_to_responses' }));
          }

          // Build vector store IDs
          const vectorStoreIds = [];
          if (appSession.companyVectorStoreId) {
            vectorStoreIds.push(appSession.companyVectorStoreId);
          }

          // Call Responses API with PDF brain
          const { text: detailedMarkdown } = await generateResponse(
            [...appSession.history, { role: 'user', content: query }],
            vectorStoreIds
          );

          // Send detailed markdown to frontend
          if (ws.readyState === WebSocket.OPEN) {
            ws.send(JSON.stringify({
              type: 'structured_response',
              text: detailedMarkdown
            }));
          }

          // Return to Realtime API - it will summarize for voice
          rtSession.submitFunctionOutput(call_id, detailedMarkdown);

        }
      } catch (e) {
        console.error('❌ Error handling function call:', e);
        if (rtSession) {
          rtSession.submitFunctionOutput(event.call_id, JSON.stringify({
            error: 'Failed to process request: ' + e.message
          }));
        }
      }
    });

    // User speech transcription
    rtSession.on('conversation.item.input_audio_transcription.completed', (event) => {
      const transcript = event.transcript || '';

      if (ws.readyState === WebSocket.OPEN && transcript) {
        ws.send(JSON.stringify({
          type: 'user_transcript',
          text: transcript
        }));
      }

      // Save to history
      if (transcript && !appSession.history.some(m => m.content === transcript)) {
        appSession.history.push({ role: 'user', content: transcript });
      }
    });

    // ========== Handle Frontend Messages → OpenAI Realtime ==========

    ws.on('message', (data) => {
      try {
        const msg = JSON.parse(data.toString());

        // Audio from microphone
        if (msg.type === 'audio') {
          rtSession.sendAudio(msg.audio); // base64 PCM16
        }

        // Text message (optional)
        if (msg.type === 'user_text') {
          // ✅ FIX: Handle fileId if provided (PDF upload in voice mode)
          if (msg.fileId) {
            // The fileId is actually a vectorStoreId (created by /api/upload-company)
            // Store it in the session so it can be used by function calls
            appSession.companyVectorStoreId = msg.fileId;
          }

          appSession.history.push({ role: 'user', content: msg.text });
          rtSession.sendText(msg.text);
        }

        // Interrupt/barge-in
        if (msg.type === 'interrupt') {
          rtSession.cancelResponse();
        }
      } catch (e) {
        console.error('❌ Error parsing client message:', e);
      }
    });

    // Handle frontend disconnect
    ws.on('close', () => {
      // Keep Realtime session alive for potential reconnection
    });

    ws.on('error', (error) => {
      console.error('❌ Frontend WebSocket error:', error);
    });

    // Send ready signal to frontend
    ws.send(JSON.stringify({
      type: 'ready',
      sessionId: sessionId
    }));

  } catch (error) {
    console.error('❌ Error setting up Realtime connection:', error);
    if (ws.readyState === WebSocket.OPEN) {
      ws.send(JSON.stringify({
        type: 'error',
        error: 'Failed to initialize Realtime API connection'
      }));
    }
    ws.close();
  }
});

// ---------- SPA CATCH-ALL ----------
app.get('*', (req, res) => {
  res.sendFile(path.join(distPath, 'index.html'));
});

// ---------- START SERVER ----------
server.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
  console.log(`🎙️ WebSocket: ws://localhost:${PORT}/realtime`);
  console.log(`📁 Static files: ${distPath}`);
});