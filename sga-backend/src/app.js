import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import swaggerUi from 'swagger-ui-express';
import { env } from './config/env.js';
import routes from './routes/index.js';
import { openapi } from './docs/openapi.js';
import { errorHandler } from './middleware/auth.js';

const app = express();
app.set('trust proxy', 1); // IP real detrás de un hosting
app.use(helmet({ contentSecurityPolicy: false }));
app.use(cors({ origin: env.nodeEnv === 'production' ? env.corsOrigin : true }));
app.use(express.json({ limit: '100kb' }));

app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(openapi)); // Documentación Swagger
app.use('/api', routes);
app.get('/', (req, res) => res.json({ api: 'SIGAE', docs: '/api-docs' }));
app.use((req, res) => res.status(404).json({ message: 'Ruta no encontrada' }));
app.use(errorHandler);

export default app;
