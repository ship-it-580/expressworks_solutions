//lisätään nodejs path-moduuli
const path = require('path')
//lisätään express-moduuli
const express = require('express')

//käynnistetään palvelin
const app = express()

//palvelin hostaa kaikkia tiedostoja 'static':ina eli sellaisenaan, jotka löytyvät samasta hakemistosta kuin itse tiedosto
app.use(express.static(path.join(__dirname, 'public')))

//palvelin kuuntelee argumenttina saatua porttia
app.listen(process.argv[2])