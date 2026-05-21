import React, { useState } from 'react'

type FormState = {
  email: string
  fullName: string
  phone: string
  businessName: string
  about: string
  services: string
  unique: string
  audience: string
  competitors: string
  goal: string
  needNewOrRedesign: string
  features: string
  style: string
  preferredContact: string
  deadline: string
  budget: string
}

const initialState: FormState = {
  email: 'preyeomoda96@gmail.com',
  fullName: '',
  phone: '+2349067500968',
  businessName: '',
  about: '',
  services: '',
  unique: '',
  audience: '',
  competitors: '',
  goal: '',
  needNewOrRedesign: '',
  features: '',
  style: '',
  preferredContact: 'Email',
  deadline: '',
  budget: '',
}

export default function Questionnaire() {
  const [form, setForm] = useState<FormState>(initialState)
  const [loading, setLoading] = useState(false)
  const [success, setSuccess] = useState(false)
  const [error, setError] = useState<string | null>(null)

  function update<K extends keyof FormState>(key: K, value: FormState[K]) {
    setForm(prev => ({ ...prev, [key]: value }))
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setError(null)

    // Basic required checks
    const required: (keyof FormState)[] = ['email','fullName','phone','businessName','goal','services']
    for (const k of required) {
      if (!form[k]) {
        setError('Please fill out all required fields marked with *')
        return
      }
    }

    setLoading(true)
    try {
      const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:4000'
      const res = await fetch(`${API_URL}/api/submit`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      })
      if (!res.ok) throw new Error((await res.text()) || 'Submission failed')
      setSuccess(true)
    } catch (err: any) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  const whatsappLink = `https://wa.me/2349067500968`
  const mailtoLink = `mailto:preyeomoda96@gmail.com`

  if (success) {
    return (
      <div className="card success">
        <h2>Thanks — your response has been recorded.</h2>
        <p>We've sent a notification to the site owner. You can also reach out directly:</p>
        <div className="contact-row">
          <a className="btn whatsapp" href={whatsappLink} target="_blank" rel="noreferrer">Chat on WhatsApp</a>
          <a className="btn email" href={mailtoLink}>Send Email</a>
        </div>
      </div>
    )
  }

  return (
    <form className="card" onSubmit={handleSubmit}>
      <section>
        <h3>Personal Information</h3>
        <label>Email *
          <input value={form.email} onChange={e => update('email', e.target.value)} required />
        </label>

        <label>Full Name *
          <input value={form.fullName} onChange={e => update('fullName', e.target.value)} required />
        </label>

        <label>Phone Number *
          <input value={form.phone} onChange={e => update('phone', e.target.value)} required />
        </label>

        <label>Business Name *
          <input value={form.businessName} onChange={e => update('businessName', e.target.value)} required />
        </label>
      </section>

      <section>
        <h3>Business Information</h3>
        <label>Tell us about your business *
          <textarea value={form.about} onChange={e => update('about', e.target.value)} required />
        </label>

        <label>What services do you offer? *
          <textarea value={form.services} onChange={e => update('services', e.target.value)} required />
        </label>

        <label>What makes your business unique?
          <textarea value={form.unique} onChange={e => update('unique', e.target.value)} />
        </label>

        <label>Who is your target audience?
          <input value={form.audience} onChange={e => update('audience', e.target.value)} />
        </label>

        <label>Who are your competitors?
          <input value={form.competitors} onChange={e => update('competitors', e.target.value)} />
        </label>
      </section>

      <section>
        <h3>Website Information</h3>
        <label>What is the main goal of the website? *
          <textarea value={form.goal} onChange={e => update('goal', e.target.value)} required />
        </label>

        <label>Do you need a new website or redesign?
          <select value={form.needNewOrRedesign} onChange={e => update('needNewOrRedesign', e.target.value)}>
            <option value="">Select</option>
            <option>New website</option>
            <option>Redesign</option>
            <option>Both</option>
          </select>
        </label>

        <label>What features do you want on the website?
          <textarea value={form.features} onChange={e => update('features', e.target.value)} />
        </label>

        <label>What style or vision do you want for the website?
          <input value={form.style} onChange={e => update('style', e.target.value)} />
        </label>

        <label>Preferred way to communicate *
          <select value={form.preferredContact} onChange={e => update('preferredContact', e.target.value)} required>
            <option>Email</option>
            <option>WhatsApp</option>
            <option>Phone</option>
          </select>
        </label>
      </section>

      <section>
        <h3>Budget & Timeline</h3>
        <label>Project Deadline
          <input type="date" value={form.deadline} onChange={e => update('deadline', e.target.value)} />
        </label>

        <label>Budget Range
          <input value={form.budget} onChange={e => update('budget', e.target.value)} placeholder="e.g. $500 - $2,000" />
        </label>
      </section>

      {error && <div className="error">{error}</div>}

      <div className="form-actions">
        <button className="submit-btn" type="submit" disabled={loading}>{loading ? 'Submitting...' : 'Submit'}</button>
      </div>

      <div className="contact-row small">
        <a className="chip whatsapp" href={whatsappLink} target="_blank" rel="noreferrer">WhatsApp</a>
        <a className="chip email" href={mailtoLink}>Email</a>
      </div>
    </form>
  )
}
