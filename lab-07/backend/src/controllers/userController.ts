import { Request, Response, NextFunction } from 'express';

export const createUser = async (req: Request, res: Response, next: NextFunction) => {
  try {
    res.status(501).json({ error: 'Not implemented' });
  } catch (error) {
    next(error);
  }
};

export const getUsers = async (req: Request, res: Response, next: NextFunction) => {
  try {
    res.status(501).json({ error: 'Not implemented' });
  } catch (error) {
    next(error);
  }
};

export const getUserById = async (req: Request, res: Response, next: NextFunction) => {
  try {
    res.status(501).json({ error: 'Not implemented' });
  } catch (error) {
    next(error);
  }
};

