const express = require('express')
const app = express()
const port = 3000
const saved_urls = require('./saved_url.json')

app.use(express.json()) // for parsing application/json



app.get('/', (req, res) => {
  res.send('Hello World!')
})

// get is when a user wants to get data from the server
app.get('/l/:value', (req, res) => {
  const value = req.params.value
  if (saved_urls[value] != undefined) {
    res.redirect(saved_urls[value])
  } else {
    res.send("Invalid url")
  }
})

// Post is when a user wants to give data to create or process something
app.post('/shorten', (req, res) => {
  console.log(req.body)
  const url_to_shorten = req.body.url_to_shorten
  res.json(url_to_shorten)
})


app.listen(port, () => {
  console.log(`quicklink listening on port ${port}`)
})
