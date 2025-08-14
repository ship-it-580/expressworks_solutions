//lisätään express-moduuli


//käynnistetään serveri
const app = express()
const express = require('express')
//funktio joka vastaanottaa GET kutsuja
app.get('/home', function(req, res) {
        //Kun palvelin saa GET kutsun, se palauttaa tekstin ja päättää kutsun
        res.end('Hello World!')
    })

    //palvelin kuuntelee porttia, jonka se saa kolmantena argumenttina komentokehotteesta
    app.listen(process.argv[2])