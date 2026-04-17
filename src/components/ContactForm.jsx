import { useState } from 'react'
import { useNavigate } from 'react-router-dom'

export default function ContactForm() {
  const navigate = useNavigate()
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    service: '',
    description: '',
    budget: ''
  })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [error, setError] = useState('')

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setIsSubmitting(true)
    setError('')

    try {
      // Using Formsubmit.co - Free, no signup needed
      const response = await fetch('https://formsubmit.co/ajax/techpecsor@gmail.com', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        },
        body: JSON.stringify({
          name: formData.fullName,
          email: formData.email,
          phone: formData.phone,
          service: formData.service,
          message: formData.description,
          budget: formData.budget || 'Not specified',
          _subject: `New Contact Form: ${formData.service} - ${formData.fullName}`,
          _template: 'table'
        })
      })

      const data = await response.json()

      if (response.ok && data.success) {
        // Reset form
        setFormData({
          fullName: '',
          email: '',
          phone: '',
          service: '',
          description: '',
          budget: ''
        })
        // Redirect to thank you page
        navigate('/thank-you')
      } else {
        throw new Error('Failed to send')
      }
    } catch (err) {
      console.error('Failed to send email:', err)
      setError('Failed to send message. Please try again or contact us directly at techpecsor@gmail.com')
      setIsSubmitting(false)
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {error && (
        <div className="bg-primary/10 border border-primary text-primary px-4 py-3 rounded-lg">
          {error}
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <input
          type="text"
          name="fullName"
          placeholder="Full Name"
          value={formData.fullName}
          onChange={handleChange}
          className="bg-background border border-muted/30 text-text px-4 py-3 rounded-lg focus:outline-none focus:border-primary transition"
          required
        />
        <input
          type="email"
          name="email"
          placeholder="Email Address"
          value={formData.email}
          onChange={handleChange}
          className="bg-background border border-muted/30 text-text px-4 py-3 rounded-lg focus:outline-none focus:border-primary transition"
          required
        />
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <input
          type="tel"
          name="phone"
          placeholder="Phone Number"
          value={formData.phone}
          onChange={handleChange}
          className="bg-background border border-muted/30 text-text px-4 py-3 rounded-lg focus:outline-none focus:border-primary transition"
          required
        />
        <select
          name="service"
          value={formData.service}
          onChange={handleChange}
          className="bg-background border border-muted/30 text-text px-4 py-3 rounded-lg focus:outline-none focus:border-primary transition"
          required
        >
          <option value="">Service Required</option>
          <option value="UI/UX Design">UI/UX Design</option>
          <option value="Web Design">Web Design</option>
          <option value="Logo Design">Logo Design</option>
          <option value="Poster Design">Poster Design</option>
          <option value="Brand Identity">Brand Identity</option>
          <option value="Other">Other</option>
        </select>
      </div>

      <textarea
        name="description"
        placeholder="Project Description"
        rows="5"
        value={formData.description}
        onChange={handleChange}
        className="w-full bg-background border border-muted/30 text-text px-4 py-3 rounded-lg focus:outline-none focus:border-primary transition"
        required
      ></textarea>

      <input
        type="text"
        name="budget"
        placeholder="Budget Range (optional)"
        value={formData.budget}
        onChange={handleChange}
        className="w-full bg-background border border-muted/30 text-text px-4 py-3 rounded-lg focus:outline-none focus:border-primary transition"
      />

      <button
        type="submit"
        disabled={isSubmitting}
        className="w-full bg-primary text-white px-8 py-4 rounded-full font-semibold hover:bg-primary/90 transition disabled:opacity-50 disabled:cursor-not-allowed"
      >
        {isSubmitting ? 'Sending...' : 'Send Message'}
      </button>
    </form>
  )
}
