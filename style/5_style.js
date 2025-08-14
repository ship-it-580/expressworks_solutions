//tuodaan express kirjasto
const express = require('express')
//luodaan express-palvelin
const app = express()
//tuodaan stylus-kirjasto
const stylus = require('stylus')

//otetaan stylus käyttään argumenttina annetussa hakemistossa
app.use(stylus.middleware(process.argv[3]))
//kerrotaan expressille, että kaikki tässä hakemistossa olevat tiedostot ovat staattisia
app.use(express.static(process.argv[3]))

//palvelin kuuntelee argumenttina annettua porttia
app.listen(process.argv[2])