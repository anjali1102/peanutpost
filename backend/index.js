import express from 'express'
import db from './db.js'

const app = express()
const PORT = 3000
app.use(express.json())

app.get('/', (req, res) => {
    res.send('server is running')
})

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`)
})