import { Router } from 'express'
import prisma from '../lib/prisma.js'
import { authenticateToken } from '../middleware/checkAuth.js'

const usersRouter = Router()

usersRouter.get('/me', authenticateToken, async (req, res) => {
    try {
        const userId = (req as any).user.id;
        const user = await prisma.users.findUnique({
            where: { id: userId }
        })

        if (!user) {
            return res.status(404).json({ message: 'User not found' })
        }

        const { mdp, ...userWithoutPassword } = user
        return res.status(200).json(userWithoutPassword)
        
    } catch (error) {
        console.error(error)
        res.status(500).json({ error: 'Internal Server Error' })
    }
})

export default usersRouter
