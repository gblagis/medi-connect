import { Response } from 'express';
import { AuthRequest } from '../middleware/authMiddleware'; // Χρειαζόμαστε το AuthRequest για να ξέρουμε ποιος γιατρός είναι
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

// Ρύθμιση Ωραρίου (Μόνο για Γιατρούς)
export const updateAvailability = async (req: AuthRequest, res: Response) => {
  try {
    const doctorId = req.user?.id;
    const { availability } = req.body; 
    // Περιμένουμε έναν πίνακα, π.χ.: 
    // [{ dayOfWeek: 1, startTime: "09:00", endTime: "17:00" }]

    // 1. Σβήνουμε τα παλιά ωράρια (για να μην έχουμε διπλότυπα)
    await prisma.availability.deleteMany({
      where: { doctorId }
    });

    // 2. Περνάμε τα καινούργια
    // Χρησιμοποιούμε Promise.all για να τρέξουν όλες οι εγγραφές ταυτόχρονα (πιο γρήγορο)
    const newAvailability = await Promise.all(
      availability.map((slot: any) => 
        prisma.availability.create({
          data: {
            doctorId: doctorId as string,
            dayOfWeek: slot.dayOfWeek,
            startTime: slot.startTime,
            endTime: slot.endTime
          }
        })
      )
    );

    res.json({ message: 'Availability updated', data: newAvailability });

  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
};