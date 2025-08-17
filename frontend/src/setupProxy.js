import { createProxyMiddleware } from 'http-proxy-middleware';

export default function (app) {
  app.use(
    ['/auth', '/users', '/products', '/waste'],
    createProxyMiddleware({
      target: 'http://localhost:5000',
      changeOrigin: true,
    })
  );
}
