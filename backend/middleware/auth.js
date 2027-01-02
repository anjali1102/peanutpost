import db from '../db.js'

const getOperativeSessionByToken = db.prepare(`
  SELECT
    sessions.token,
    sessions.expires_at,
    users.id AS user_id,
    users.email,
    users.role
  FROM sessions
  JOIN users ON users.id = sessions.user_id
  WHERE sessions.token = ?
`)

const deleteSessionByToken = db.prepare(
  'DELETE FROM sessions WHERE token = ?',
)

export function requireAuth(req, res, next) {
  const sessionCookieToken = req.cookies?.eden_session
  if (!sessionCookieToken) {
    return res.status(401).json({ error: 'Authentication required.' })
  }

  const operativeSession = getOperativeSessionByToken.get(sessionCookieToken)
  if (!operativeSession) {
    return res.status(401).json({ error: 'Invalid session.' })
  }

  if (operativeSession.expires_at < Date.now()) {
    deleteSessionByToken.run(sessionCookieToken)
    res.clearCookie('eden_session', { path: '/' })
    return res.status(401).json({ error: 'Session expired.' })
  }

  req.user = {
    id: operativeSession.user_id,
    email: operativeSession.email,
    role: operativeSession.role,
  }

  return next()
}

export function requireRole(...allowedRoles) {
  return (req, res, next) => {
    if (!req.user) {
      return res.status(401).json({ error: 'Authentication required.' })
    }
    if (!allowedRoles.includes(req.user.role)) {
      return res.status(403).json({ error: 'Insufficient operative clearance.' })
    }
    return next()
  }
}
