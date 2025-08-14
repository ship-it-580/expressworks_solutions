//lisätään express-moduuli
const path = require("path")
const express = require('express')
const { profileEnd } = require("console")
//käynnistetään pavelin
const app = express()
//asetetaan 'view engineksi' 'pug'-moduuli
app.set('view engine', 'pug')

//kerrotaan expressille mistä template-tiedostot löytyy
app.set('views', path.join('templates'))

//asetetaan palvelimelle reitti GET-pyyntöä varten
app.get('/home', function(req, res) {
    /*kun palvelin saa GET-kutsun se palauttaa pug:illa renderöitynä index.pug tiedoston sisällön, 
    sekä tallentaa tämän hetkisen päivämäärän muuttujaan, jonka pug-tiedosto lukee */

        res.render('index', {date: new Date().toDateString()})
        
    })

//palvelin kuuntelee argumenttina saatua porttia

app.listen(process.argv[2])