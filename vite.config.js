import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';
import { generateChatReply } from './api/chat.js';

function localChatApiPlugin(apiKey) {
  return {
    name: 'local-chat-api',
    configureServer(server) {
      server.middlewares.use('/api/chat', (req, res, next) => {
        if (req.method !== 'POST') return next();

        let rawBody = '';
        req.on('data', (chunk) => {
          rawBody += chunk;
        });
        req.on('end', async () => {
          try {
            const parsed = JSON.parse(rawBody || '{}');
            const result = await generateChatReply({
              message: parsed.message,
              history: parsed.history,
              apiKey,
            });
            res.statusCode = result.status;
            res.setHeader('Content-Type', 'application/json');
            res.end(JSON.stringify(result.body));
          } catch {
            res.statusCode = 500;
            res.setHeader('Content-Type', 'application/json');
            res.end(JSON.stringify({ fallback: true, error: 'Invalid request payload' }));
          }
        });
      });
    },
  };
}

// https://vite.dev/config/
export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '');
  return {
    plugins: [react(), localChatApiPlugin(env.GROQ_API_KEY)],
  };
});
