const express = require('express')
const app = express()
const port = 3000

app.get('/', (req, res) => {
  res.send('Hello World!')
})


app.post('/', (req, res) => {
  res.send('Got a POST request')
})

app.get('/l/:value', (req, res) => {
  const value = req.params.value
  if (value === 'test') {
    res.redirect('https://google.com')
  } else {
    res.send("Invalid url")
  }
})

app.listen(port, () => {
  console.log(`quicklink listening on port ${port}`)
})
