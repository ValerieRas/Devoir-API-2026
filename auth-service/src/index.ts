import 'dotenv/config'
import express from 'express'
import healthRouter from './routes/health.js'
import authRouter from './routes/auth.js'
import usersRouter from './routes/users.js'


const app = express()

app.use(express.json())
app.use('/health', healthRouter)
app.use('/auth', authRouter)
app.use('/users', usersRouter)


app.get('/', (req, res) => {
  res.json({ message: 'Welcome to auth API' })
})


const PORT :number = process.env.PORT ? Number(process.env.PORT) : 3002

app.listen(PORT, '0.0.0.0', () => {
  console.log(`Server is running on http://localhost:${PORT}`)
})


