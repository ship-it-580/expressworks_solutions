//lisätään express-moduuli
const express = require('express')
//käynnistetään express-palvelin
const app = express()
//lisätään bodyparser-moduuli
const bodyparser = require('body-parser')

//otetaan bodyparser 
app.use(bodyparser.urlencoded({extended: false}))

//palvelin vastaanottaa POST-kutsun ja käynnistään funktion
app.post('/form', function(req, res) {
        //funktio palauttaa POST-kutsun mukana tulleen merkkijonon ja palauttaa sen käännettynä takaperoiseksi
        res.send(req.body.str.split('').reverse().join(''))
    })

//palvelin kuuntelee argumentista saatua porttia
app.listen(process.argv[2])