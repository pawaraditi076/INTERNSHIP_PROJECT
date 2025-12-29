const express = require('express')
const cors = require('cors')

const { authUser } = require('./utils/auth')

const commonRouter = require('./routes/common')
const studentRouter = require('./routes/student')
const videoRouter = require('./routes/video')
const courseRouter = require('./routes/course')

const app = express()
app.use(cors())
app.use(express.json())

// authentication middleware
app.use(authUser)

// routes
app.use('/course',courseRouter)
app.use('/common', commonRouter)
app.use('/student', studentRouter)
app.use('/video', videoRouter)

app.listen(4000, '10.225.162.147', () => {
  console.log('Server running on port 4000')
})


