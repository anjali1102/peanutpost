import { Router } from 'express'
import db from '../db.js'
import { requireAuth, requireRole } from '../middleware/auth.js'

const router = Router()

const getAllMissions = db.prepare(
  'SELECT * FROM missions ORDER BY code_number DESC',
)
const getMaxCodeNumber = db.prepare(
  'SELECT COALESCE(MAX(code_number), 100) AS maxCode FROM missions',
)
const insertMission = db.prepare(`
  INSERT INTO missions (
    id, code_number, title, jp_subtitle, description,
    operative, status, priority, liked, attach_quote, quote_text, pin_color
  ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
`)
const getMissionById = db.prepare('SELECT * FROM missions WHERE id = ?')
const updateMissionFields = db.prepare(
  'UPDATE missions SET status = ?, liked = ? WHERE id = ?',
)
const deleteMissionById = db.prepare('DELETE FROM missions WHERE id = ?')

const PIN_COLORS = ['pink', 'gold', 'mint', 'rose']

function formatMissionRow(row) {
  return {
    id: row.id,
    codeNumber: row.code_number,
    title: row.title,
    jpSubtitle: row.jp_subtitle,
    description: row.description,
    operative: row.operative,
    status: row.status,
    priority: row.priority,
    liked: Boolean(row.liked),
    attachQuote: Boolean(row.attach_quote),
    quoteText: row.quote_text ?? undefined,
    pinColor: row.pin_color,
    createdAt: row.created_at,
  }
}

router.use(requireAuth)

router.get('/', (_req, res) => {
  const rows = getAllMissions.all()
  return res.status(200).json({ missions: rows.map(formatMissionRow) })
})

router.post('/', requireRole('loid', 'yor', 'anya'), (req, res) => {
  const title = typeof req.body?.title === 'string' ? req.body.title.trim() : ''
  const description =
    typeof req.body?.description === 'string' ? req.body.description.trim() : ''

  if (!title || !description) {
    return res
      .status(400)
      .json({ error: 'Mission title and description are required.' })
  }

  const { maxCode } = getMaxCodeNumber.get()
  const nextCode = maxCode + 1
  const id = `m-${nextCode}`
  const operative = req.body?.operative ?? req.user.role
  const status = req.body?.status ?? 'waku_waku'
  const priority = req.body?.priority ?? 'medium'
  const attachQuote = req.body?.attachQuote ? 1 : 0
  const quoteText = attachQuote ? (req.body?.quoteText ?? null) : null
  const pinColor = PIN_COLORS[nextCode % PIN_COLORS.length]

  insertMission.run(
    id,
    nextCode,
    title,
    '新規ミッション',
    description,
    operative,
    status,
    priority,
    0,
    attachQuote,
    quoteText,
    pinColor,
  )

  const created = getMissionById.get(id)
  return res.status(201).json({ mission: formatMissionRow(created) })
})

router.patch('/:id', (req, res) => {
  const existing = getMissionById.get(req.params.id)
  if (!existing) {
    return res.status(404).json({ error: 'Mission not found.' })
  }

  const nextStatus = req.body?.status ?? existing.status
  const nextLiked =
    typeof req.body?.liked === 'boolean' ? (req.body.liked ? 1 : 0) : existing.liked

  updateMissionFields.run(nextStatus, nextLiked, existing.id)
  const updated = getMissionById.get(existing.id)
  return res.status(200).json({ mission: formatMissionRow(updated) })
})

router.delete('/:id', requireRole('loid', 'yor'), (req, res) => {
  const result = deleteMissionById.run(req.params.id)
  if (result.changes === 0) {
    return res.status(404).json({ error: 'Mission not found.' })
  }
  return res.status(200).json({ ok: true })
})

export default router
