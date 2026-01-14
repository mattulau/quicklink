const express = require('express')
const app = express()
const port = 3000

let saved_urls = {cheese: ('https://google.com')}

app.get('/', (req, res) => {
  res.send('Hello World!')
})

// Post is when a user wants to give data to create or process something
app.post('/', (req, res) => {
  res.send('Got a POST request')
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

app.listen(port, () => {
  console.log(`quicklink listening on port ${port}`)
})
