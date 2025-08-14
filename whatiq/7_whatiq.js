//lisätään express kirjasto
const express = require('express')
//luodaan express-pavelin
const app = express()

//luodaan get-reitti /search
app.get('/search', function(req, res){
    //palautetaan selaimelle pyynnön tulos JSON muodossa
    res.send(req.query)
})

//palvelin kuuntelee argumenttina saatua porttia
app.listen(process.argv[2])