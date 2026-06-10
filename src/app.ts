import express from 'express';
import cors from 'cors';
import { clientRouter } from './routes/clientRoutes';

const app = express();

app.use(cors());
app.use(express.json());

app.use('/api/clients', clientRouter);

export { app };