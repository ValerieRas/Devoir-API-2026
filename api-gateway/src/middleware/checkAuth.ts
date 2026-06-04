import { Request, Response, NextFunction } from 'express'

const PORTAuth :number = process.env.PORTAuth ? Number(process.env.PORTAuth) : 3002

export const checkAuth = async (req: Request, res: Response, next: NextFunction) => {
  const authHeader = req.headers['authorization'];

  if(req.method === 'GET') {
    return next();
  }

  if (!authHeader) {
    return res.status(401).json({ error: 'Autorisation manquante' });
  }
  
  const authResponse = await fetch(`http://localhost:${PORTAuth}/users/me`, {
      method: 'GET',
      headers: { 
        'Authorization': authHeader,
        'Content-Type': 'application/json'
      }
    });
      
    if (!authResponse.ok) {  
      res.status(401).json({ error: 'Unauthorized: Token invalide' , status: authResponse.status, statusText: authResponse.statusText});
      return;
    }
    else{
      const authData = await authResponse.json();
      req.headers['X-User-Id'] = authData.id.toString();
    }

  next();
};