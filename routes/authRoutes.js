import { Router } from 'express';
import cors from 'cors';
import { registerUser, loginUser} from '../controllers/authController.js'

const router = Router();

// midlleware

router.use(
    cors({
        credentials: true,
        origin: 'http://localhost:5173'
    })
)

router.post('/register', registerUser)
router.post('/login', loginUser)
router.get('/verify', async (req, res) => {
    try {
      const token = req.header('Authorization')?.replace('Bearer ', '');
      if (!token) {
        return res.status(401).json({ error: 'Authentication required' });
      }
      
      const decoded = jwt.verify(token, process.env.JWT_SECRET);
      const user = await User.findById(decoded.id);
      
      if (!user) {
        return res.status(401).json({ error: 'User not found' });
      }
      
      res.json({ valid: true });
    } catch (error) {
      res.status(401).json({ error: 'Please authenticate' });
    }
  });
  
export default router