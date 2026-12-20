import { generate } from '../lib/generate.js';

export default async function handler(request, response) {
  response.setHeader('Cache-Control', 'no-store');
  if (request.method !== 'POST') {
    return response.status(405).json({error:'Method not allowed.'});
  }
  if (!/^application\/json(?:\s*;|$)/i.test(request.headers['content-type'] || '')) {
    return response.status(415).json({error:'Use JSON.'});
  }
  const [status, data] = await generate(request.body, process.env.OPENAI_API_KEY);
  return response.status(status).json(data);
}
