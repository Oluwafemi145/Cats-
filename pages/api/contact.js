// Demo API route for receiving contact submissions on platforms that support serverless functions (e.g., Vercel).
export default async function handler(req, res) {
  if (req.method !== 'POST') {
    res.status(405).json({ message: 'Method not allowed' })
    return
  }
  const body = req.body || {}
  // TODO: Replace with email sending (SendGrid, Mailgun) or database save.
  console.log('Contact submission received:', body)
  res.status(200).json({ message: 'Received' })
}
