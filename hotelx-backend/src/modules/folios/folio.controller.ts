import { Response } from 'express';
import { AuthRequest } from '../../core/middleware/auth.middleware';
import { Folio } from './folio.model';
import { Transaction } from './transaction.model';

// 1. Ek naya kharcha (Charge) ya payment bill mein jodna
export const postTransaction = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { folioId, type, category, description, amount } = req.body;

    const folio = await Folio.findById(folioId);
    if (!folio || folio.status === 'CLOSED') {
      res.status(400).json({ message: 'Bill nahi mila ya phir close ho chuka hai' });
      return;
    }

    // Naya transaction save karo
    const transaction = await Transaction.create({
      folioId, type, category, description, amount
    });

    // Master bill ka total balance update karo
    // Agar CHARGE hai toh paisa badhega (+), Agar PAYMENT hai toh kam hoga (-)
    if (type === 'PAYMENT' || type === 'REFUND') {
      folio.balance -= amount;
    } else {
      folio.balance += amount;
    }
    await folio.save();

    res.status(201).json({ transaction, currentBalance: folio.balance });
  } catch (error) {
    res.status(500).json({ message: 'Transaction save karne mein error aayi' });
  }
};

// 2. Kisi ek booking ka pura bill dekhna
export const getFolio = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { reservationId } = req.params;
    
    // Pehle master bill dhundho
    const folio = await Folio.findOne({ reservationId });
    if (!folio) {
      res.status(404).json({ message: 'Is booking ka koi bill nahi mila' });
      return;
    }

    // Phir us bill ke saare transactions dhundho
    const transactions = await Transaction.find({ folioId: folio._id }).sort({ postedAt: -1 });

    res.json({
      folioInfo: folio,
      transactions: transactions
    });
  } catch (error) {
    res.status(500).json({ message: 'Bill fetch karne mein error aayi' });
  }
};