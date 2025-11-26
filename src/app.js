import cors from 'cors';
import express from 'express';
import rateLimit from 'express-rate-limit';
import helmet from 'helmet';
import morgan from 'morgan';

import path, { dirname } from 'path';
import { fileURLToPath } from 'url';
import extractRoute from './routes/extract.js';
import healthCheckRouter from './routes/healthCheck.routes.js';
import itemRouter from './routes/query.js';
import parseRSS from './services/rssService.js';
import { awsPutObject } from './services/s3Service.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use(cors());
app.use(helmet());

if (process.env.NODE_ENV === 'development') {
  app.use(morgan('dev'));
}

const limiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 100
});
app.use(limiter);

app.use('/api/health', healthCheckRouter);

app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

// Serve arquivos estáticos
app.use(express.static(path.join(__dirname, 'public')));

app.use('/', itemRouter)
app.use('/api/extract', extractRoute)

app.get('/api/rss', async (req, res, next) => {
  try {
    const { url } = req.query;

    if (!url) {
      return res.status(400).json({
        error: 'Bad Request',
        message: 'O parâmetro "url" é obrigatório'
      });
    }

    const feedItems = await parseRSS(url);
    awsPutObject(feedItems)
    // console.log(feedItems)
    res.status(200).json({
      status: 'success',
      results: feedItems.length,
      data: feedItems
    });
  } catch (error) {
    next(error);
  }
});

app.use((req, res, next) => {
  res.status(404).json({
    error: 'Not Found',
    message: `A rota ${req.originalUrl} não existe`
  });
});

app.use((err, req, res, next) => {
  console.error(err.stack);

  if (err.message.includes('feed RSS') || err.message.includes('RSS')) {
    return res.status(400).json({
      error: 'Bad Request',
      message: err.message
    });
  }

  res.status(500).json({
    error: 'Internal Server Error',
    message: 'Ocorreu um erro inesperado no servidor'
  });
});

export default app;
