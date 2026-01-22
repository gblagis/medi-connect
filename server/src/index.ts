import express, { Request, Response } from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import authRoutes from './routes/authRoutes';
import doctorRoutes from './routes/doctorRoutes';

// Φόρτωση των περιβαλλοντικών μεταβλητών
dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json()); // Για να καταλαβαίνει JSON δεδομένα από το Frontend

app.use('/api/auth', authRoutes);
app.use('/api/doctor', doctorRoutes);

// Ένα απλό route για δοκιμή
app.get('/health', (req: Request, res: Response) => {
  res.send('MediConnect API is running smoothly!');
});

// Εκκίνηση του server
app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
