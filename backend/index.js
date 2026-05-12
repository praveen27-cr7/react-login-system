const express = require('express')
const cors = require('cors')
const app = express()


app.use(cors())
app.use(express.json())

app.post('/login', (req, res) => {
    const { username, password } = req.body

    if(username === 'admin' && password === 'password') {
        res.json({ success: true, message: 'Login successful' })
    } else {
        res.status(401).json({ success: false, message: 'Invalid username or password' })
    }
})

app.listen(5000, () => {
    console.log('Server is running on port 5000')
}   )