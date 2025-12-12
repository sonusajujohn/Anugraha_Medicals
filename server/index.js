import express from 'express'
import cors from 'cors'
import path from 'path'
import { fileURLToPath } from 'url'

const app = express()
app.use(cors())
app.use(express.json())

app.get('/health', (req, res) => {
  res.json({ status: 'ok', service: 'anugraha-medicals-api' })
})

app.get('/reviews', (req, res) => {
  res.json([
    { name: 'Customer A', rating: 5, comment: 'Great service and pricing!' },
    { name: 'Customer B', rating: 5, comment: 'Helpful pharmacist and quick service.' },
  ])
})

// Serve client build
const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)
const clientDist = path.resolve(__dirname, '../client/dist')
app.use(express.static(clientDist))

// SPA fallback
app.get('*', (req, res) => {
  res.sendFile(path.join(clientDist, 'index.html'))
})

const port = process.env.PORT || 5000
app.listen(port, () => {
  console.log(`API running on http://localhost:${port}`)
})
