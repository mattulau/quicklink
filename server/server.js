const express = require('express')
const app = express()
const port = 3000
const saved_urls = require('./saved_url.json')
const fs = require('fs')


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
  var data = fs.readFileSync('./saved_url.json') // grabbing a snashot of the file
  var my_urls = JSON.parse(data) // string turning to json object

  const url_to_shorten = req.body.url_to_shorten // grabbing url from the request

  const short_code = Math.random().toString(36).substring(2, 7) // this generates random code base 36 which only includes lower case and numbers

  my_urls[short_code] = url_to_shorten // this adds to the json snapshot from line 28
  var newFile = JSON.stringify(my_urls) // returning JSON object back to a string
  fs.writeFile('./saved_url.json', newFile, err => { // making changes to the JSON file
    // error checking
    if(err) throw err;
  res.json({ [short_code]: url_to_shorten}) // sends a response back to the client confirming short code and original url
  });

})


app.listen(port, () => {
  console.log(`quicklink listening on port ${port}`)
})
