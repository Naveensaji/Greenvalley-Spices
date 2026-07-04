import { defineConfig, loadEnv } from 'vite'
import path from 'path'
import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'

function figmaAssetResolver() {
  return {
    name: 'figma-asset-resolver',
    resolveId(id: string) {
      if (id.startsWith('figma:asset/')) {
        const filename = id.replace('figma:asset/', '')
        return path.resolve(__dirname, 'src/assets', filename)
      }
    },
  }
}

function resendApiPlugin(env: Record<string, string>) {
  return {
    name: 'resend-api',
    configureServer(server: any) {
      server.middlewares.use(async (req: any, res: any, next: any) => {
        if (req.url === '/api/send' && req.method === 'POST') {
          try {
            let body = '';
            req.on('data', (chunk: any) => {
              body += chunk;
            });
            req.on('end', async () => {
              try {
                const data = JSON.parse(body);
                const apiKey = env.RESEND_API_KEY || process.env.RESEND_API_KEY;
                const receiverEmail = env.RECEIVER_EMAIL || process.env.RECEIVER_EMAIL || 'chackochanperumpallil@gmail.com';

                if (!apiKey || apiKey.startsWith('re_your_api_key')) {
                  console.warn('⚠️  RESEND_API_KEY is not configured or is using placeholder in .env!');
                }

                const response = await fetch('https://api.resend.com/emails', {
                  method: 'POST',
                  headers: {
                    'Authorization': `Bearer ${apiKey}`,
                    'Content-Type': 'application/json',
                  },
                  body: JSON.stringify({
                    from: 'Green Valley Spices <onboarding@resend.dev>',
                    to: receiverEmail,
                    reply_to: data.email,
                    subject: `New Bulk Inquiry: ${data.product || 'Spices'} from ${data.name}`,
                    html: `
                      <div style="font-family: sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; border: 1px solid #c9a96e; border-radius: 12px; background-color: #0a1a0d; color: #f0ede6;">
                        <h2 style="color: #c9a96e; font-family: Georgia, serif; border-bottom: 1px solid rgba(201,169,110,0.2); padding-bottom: 10px; margin-top: 0;">New Contact Inquiry</h2>
                        <p style="margin: 15px 0;"><strong>Name:</strong> ${data.name}</p>
                        <p style="margin: 15px 0;"><strong>Email:</strong> <a href="mailto:${data.email}" style="color: #c9a96e; text-decoration: none;">${data.email}</a></p>
                        <p style="margin: 15px 0;"><strong>Phone Number:</strong> <a href="tel:${data.phone}" style="color: #c9a96e; text-decoration: none;">${data.phone}</a></p>
                        <p style="margin: 15px 0;"><strong>Company:</strong> ${data.company || 'N/A'}</p>
                        <p style="margin: 15px 0;"><strong>Product Interest:</strong> <span style="text-transform: capitalize; font-weight: bold; color: #ebd1a6;">${data.product === 'both' ? 'Green Cardamom & Black Pepper' : data.product === 'cardamom' ? 'Green Cardamom' : 'Black Pepper'}</span></p>
                        <div style="margin-top: 20px; padding: 15px; background-color: rgba(255,255,255,0.05); border-radius: 8px; border-left: 3px solid #c9a96e;">
                          <p style="margin: 0; font-weight: bold; margin-bottom: 5px; color: #c9a96e;">Message:</p>
                          <p style="margin: 0; white-space: pre-wrap; line-height: 1.5; color: #e2dfd9;">${data.message}</p>
                        </div>
                        <div style="margin-top: 25px; font-size: 11px; text-align: center; color: rgba(255,255,255,0.3); border-top: 1px solid rgba(255,255,255,0.05); padding-top: 10px;">
                          Sent via Green Valley Spices Web Inquiry Portal
                        </div>
                      </div>
                    `,
                  }),
                });

                const resendData = await response.json();
                res.writeHead(response.ok ? 200 : response.status, { 'Content-Type': 'application/json' });
                res.end(JSON.stringify(resendData));
              } catch (err: any) {
                res.writeHead(500, { 'Content-Type': 'application/json' });
                res.end(JSON.stringify({ error: err.message }));
              }
            });
          } catch (err: any) {
            res.writeHead(500, { 'Content-Type': 'application/json' });
            res.end(JSON.stringify({ error: err.message }));
          }
        } else {
          next();
        }
      });
    }
  }
}

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '');
  return {
    plugins: [
      figmaAssetResolver(),
      react(),
      tailwindcss(),
      resendApiPlugin(env),
    ],
    resolve: {
      alias: {
        '@': path.resolve(__dirname, './src'),
      },
    },
    assetsInclude: ['**/*.svg', '**/*.csv'],
  }
})

