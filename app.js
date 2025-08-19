const express = require('express')
const path = require('path')
require('dotenv').config()
const Uxio = require('uxio')

const app = express()
app.use(Uxio())

app.use('/api', require('./routes').api)


app.listen(process.env.port, () => {
   console.log("Server running....")
})