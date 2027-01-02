import crypto from 'node:crypto'
import bcrypt from 'bcrypt'
import { Router } from 'express'
import db from '../db.js'
import { validateAuthPayload } from '../utils/validation.js'

const router = Router()
const BCRYPT_ROUNDS = 12
const DEFAULT_ROLE = 'anya'
const SESSION_TTL_MS = 7 * 24 * 60 * 60 * 1000 // 7 days

const createOperativeUser = db.prepare(
  'INSERT INTO users (email, password_hash, role) VALUES (?, ?, ?)',
)
const getOperativeByEmail = db.prepare(
  'SELECT id, email, password_hash, role FROM users WHERE email = ?',
)
const createOperativeSession = db.prepare(
  'INSERT INTO sessions (token, user_id, expires_at) VALUES (?, ?, ?)',
)

function issueSessionCookie(res, operativeId) {
  const sessionToken = crypto.randomBytes(32).toString('hex')
  const sessionExpiresAt = Date.now() + SESSION_TTL_MS

  createOperativeSession.run(sessionToken, operativeId, sessionExpiresAt)

  res.cookie('eden_session', sessionToken, {
    httpOnly: true,
    sameSite: 'lax',
    secure: process.env.NODE_ENV === 'production',
    path: '/',
    maxAge: SESSION_TTL_MS,
  })
}

router.post('/register', async (req, res, next) => {
  const { data, error } = validateAuthPayload(req.body)
  if (error || !data) {
    return res.status(400).json({ error })
  }

  try {
    const passwordHash = await bcrypt.hash(data.password, BCRYPT_ROUNDS)
    const insertResult = createOperativeUser.run(
      data.email,
      passwordHash,
      DEFAULT_ROLE,
    )

    issueSessionCookie(res, insertResult.lastInsertRowid)

    return res.status(201).json({
      user: {
        id: insertResult.lastInsertRowid,
        email: data.email,
        role: DEFAULT_ROLE,
      },
    })
  } catch (err) {
    if (err?.code === 'SQLITE_CONSTRAINT_UNIQUE') {
      return res
        .status(409)
        .json({ error: 'An account with this email already exists.' })
    }
    return next(err)
  }
})

router.post('/login', async (req, res, next) => {
  const { data, error } = validateAuthPayload(req.body)
  if (error || !data) {
    return res.status(400).json({ error })
  }

  try {
    const operative = getOperativeByEmail.get(data.email)
    if (!operative) {
      return res.status(401).json({ error: 'Invalid email or password.' })
    }

    const passwordMatches = await bcrypt.compare(
      data.password,
      operative.password_hash,
    )
    if (!passwordMatches) {
      return res.status(401).json({ error: 'Invalid email or password.' })
    }

    issueSessionCookie(res, operative.id)

    return res.status(200).json({
      user: {
        id: operative.id,
        email: operative.email,
        role: operative.role,
      },
    })
  } catch (err) {
    return next(err)
  }
})

export default router
