import {
  onRequestPost,
  onRequestGet
} from './functions/api/contact';

interface Env {
  ASSETS: {
    fetch(request: Request): Promise<Response>;
  };
  TURNSTILE_SECRET_KEY: string;
  RESEND_API_KEY: string;
  CONTACT_TO: string;
  CONTACT_FROM: string;
  ALLOWED_ORIGIN: string;
}

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    const url = new URL(request.url);

    if (url.pathname === '/api/contact') {
      if (request.method === 'POST') {
        return onRequestPost({ request, env });
      }

      return onRequestGet();
    }

    return env.ASSETS.fetch(request);
  },
};