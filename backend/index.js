import cookieParser from 'cookie-parser'
import express from 'express'
import './db.js'
import authRouter from './routes/auth.js'
import missionsRouter from './routes/missions.js'

const app = express()
app.set('trust proxy', 1)
const PORT = process.env.PORT || 3000

app.use(express.json())
app.use(cookieParser())

app.get('/api/health', (_req, res) => {
  res.status(200).json({ ok: true })
})

app.get('/',(req, res)=>{
    res.send("eden is running")
    
})

app.use('/api/auth', authRouter)
app.use('/api/missions', missionsRouter)

// Centralized error handler (must have 4 args)
app.use((err, _req, res, _next) => {
  console.error('Unhandled server error:', err)
  res.status(500).json({ error: 'Internal server error.' })
})

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`)
})
 