import jwt from 'jsonwebtoken';

export const signTokens = (user) => {
  const payload = { 
    id: user._id, 
    email: user.email 
  };
  
  const accessToken = jwt.sign(
    payload, 
    process.env.JWT_SECRET, 
    { expiresIn: '1h' }
  );
  
  const refreshToken = jwt.sign(
    payload, 
    process.env.JWT_REFRESH_SECRET || process.env.JWT_SECRET, 
    { expiresIn: '7d' }
  );
  
  return { accessToken, refreshToken };
};