require('dotenv').config()
const express = require('express')
const cors = require('cors')
const helmet = require('helmet')
const morgan = require('morgan')
const { v4: uuidv4 } = require('uuid')
const Database = require('better-sqlite3')
const { evaluate, patterns } = require('./evaluator')

const app = express()
const PORT = process.env.PORT || 5000

// SQLite setup
const db = new Database('profiles.db')
db.exec(`
  CREATE TABLE IF NOT EXISTS profiles (
    userId TEXT PRIMARY KEY,
    literacyLevel TEXT NOT NULL,
    deviceType TEXT NOT NULL,
    usageContext TEXT NOT NULL,
    createdAt TEXT NOT NULL
  )
`)

const insertProfile = db.prepare(`INSERT INTO profiles VALUES (@userId, @literacyLevel, @deviceType, @usageContext, @createdAt)`)
const getProfile    = db.prepare(`SELECT * FROM profiles WHERE userId = ?`)

// Middleware
app.use(helmet())
app.use(cors({ origin: process.env.CLIENT_URL || 'http://localhost:5173' }))
app.use(express.json())
app.use(morgan('dev'))

// ─── Health check ────────────────────────────────────────────────
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() })
})

// ─── POST /api/profile ───────────────────────────────────────────
app.post('/api/profile', (req, res) => {
  const { literacyLevel, deviceType, usageContext } = req.body

  const validLiteracy = ['low', 'medium', 'high']
  const validDevice = ['mobile', 'tablet', 'desktop']
  const validUsage = ['banking', 'ecommerce', 'government', 'social', 'general']

  if (!validLiteracy.includes(literacyLevel)) {
    return res.status(400).json({ error: 'Invalid literacyLevel' })
  }
  if (!validDevice.includes(deviceType)) {
    return res.status(400).json({ error: 'Invalid deviceType' })
  }
  if (!validUsage.includes(usageContext)) {
    return res.status(400).json({ error: 'Invalid usageContext' })
  }

  const userId = uuidv4()
  const profile = { userId, literacyLevel, deviceType, usageContext, createdAt: new Date().toISOString() }
  insertProfile.run(profile)

  res.status(201).json({ userId, profile })
})

// ─── POST /api/evaluate ──────────────────────────────────────────
app.post('/api/evaluate', (req, res) => {
  const { password, userId, feedbackType = 'personalized' } = req.body

  if (!password || typeof password !== 'string') {
    return res.status(400).json({ error: 'Password is required' })
  }
  if (password.length > 128) {
    return res.status(400).json({ error: 'Password too long' })
  }

  const profile = userId ? getProfile.get(userId) : null
  const result = evaluate(password, feedbackType === 'generic' ? {} : profile)

  if (feedbackType === 'both') {
    const generic = evaluate(password, {})
    const personalized = evaluate(password, profile || {})
    return res.json({ generic, personalized })
  }

  res.json(result)
})

// ─── GET /api/patterns ───────────────────────────────────────────
app.get('/api/patterns', (req, res) => {
  res.json({
    patterns: [
      { type: 'igbo_name', count: patterns.igbo.length, sample: patterns.igbo.slice(0, 5) },
      { type: 'yoruba_name', count: patterns.yoruba.length, sample: patterns.yoruba.slice(0, 5) },
      { type: 'hausa_name', count: patterns.hausa.length, sample: patterns.hausa.slice(0, 5) },
      { type: 'nigerian_place', count: patterns.places.length, sample: patterns.places.slice(0, 5) },
      { type: 'nigerian_service', count: patterns.services.length, sample: patterns.services.slice(0, 5) },
    ],
  })
})

// ─── Error handler ───────────────────────────────────────────────
app.use((err, req, res, next) => {
  console.error(err.stack)
  res.status(500).json({ error: 'Internal server error' })
})

app.listen(PORT, () => {
  console.log(`✅ Server running on http://localhost:${PORT}`)
})
