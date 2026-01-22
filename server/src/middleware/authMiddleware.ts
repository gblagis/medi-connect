import { Request, Response, NextFunction } from 'express';
import jwt from 'jsonwebtoken';

//Ορίζουμε τι μορφή έχει το "Payload" του Token μας
interface TokenPayload {
  id: string;
  role: string;
}

//Επεκτείνουμε τον τύπο του Request για να χωράει τον χρήστη.
export interface AuthRequest extends Request {
  user?: TokenPayload;
}

export const protect = (req: AuthRequest, res: Response, next: NextFunction) => {
  try {
    //Ψάχνουμε το Token στον Header
    const authHeader = req.header('Authorization');

    if (!authHeader || !authHeader.startsWith('Bearer ')) {
       return res.status(401).json({ message: 'No token, authorization denied' });
    }

    //Καθαρίζουμε το "Bearer " για να μείνει μόνο ο κωδικός
    const token = authHeader.replace('Bearer ', '');

    //Επαλήθευση 
    const decoded = jwt.verify(token, process.env.JWT_SECRET as string) as TokenPayload;

    //Αποθηκεύουμε τα στοιχεία στο req για να τα βρει η επόμενη συνάρτηση
    req.user = decoded;

    next();

  } catch (error) {
    res.status(401).json({ message: 'Token is not valid' });
  }
};