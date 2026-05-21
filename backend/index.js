require('dotenv').config()
const express = require('express')
const fs = require('fs-extra')
const fetch = require('node-fetch')
const path = require('path')
const cors = require('cors')

const app = express()
const PORT = process.env.PORT || 4000
app.use(cors())
app.use(express.json())

const DB_FILE = path.join(__dirname, 'submissions.json')
fs.ensureFileSync(DB_FILE)

function saveSubmission(data) {
  const arr = fs.readJsonSync(DB_FILE, { throws: false }) || []
  arr.push({ id: Date.now(), createdAt: new Date().toISOString(), data })
  fs.writeJsonSync(DB_FILE, arr, { spaces: 2 })
}

app.post('/api/submit', async (req, res) => {
  try {
    const payload = req.body
    // basic validation
    if (!payload.email || !payload.fullName || !payload.phone || !payload.businessName || !payload.goal || !payload.services) {
      return res.status(400).send('Missing required fields')
    }

    saveSubmission(payload)

    // send notification via Resend if configured
    const RESEND_API_KEY = process.env.RESEND_API_KEY
    const CONTACT_EMAIL = process.env.CONTACT_EMAIL || 'preyeomoda96@gmail.com'
    const FROM_EMAIL = process.env.FROM_EMAIL || 'noreply@pvventure.com'

    if (RESEND_API_KEY) {
      const html = `
        <h2>New PVenture Questionnaire Submission</h2>
        <table border="0" cellpadding="6" cellspacing="0">
          ${Object.entries(payload).map(([k,v]) => `<tr><td style="font-weight:bold">${k}</td><td>${String(v)}</td></tr>`).join('')}
        </table>
      `

      await fetch('https://api.resend.com/emails', {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${RESEND_API_KEY}`,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          from: FROM_EMAIL,
          to: [CONTACT_EMAIL],
          subject: 'New PVenture Questionnaire Submission',
          html
        })
      })
    }

    return res.status(200).json({ ok: true })
  } catch (err) {
    console.error(err)
    return res.status(500).send('Server error')
  }
})

app.get('/api/submissions', (req, res) => {
  const arr = fs.readJsonSync(DB_FILE, { throws: false }) || []
  res.json(arr)
})

app.listen(PORT, () => console.log(`Backend listening on http://localhost:${PORT}`))
