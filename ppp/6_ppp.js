//tuodaan express-kirjasto
const express = require('express')
//luodaan express-palvelin
const app = express()

//luodaan put-reitti /messages
app.put('/message/:id', function(req, res){
    //tallennetaan crypto:n luoma hashi muuttujaan hex muodossa
    const hash = require('crypto')
    //luodaan sha1 hash -olio
    .createHash('sha1')
    //lisätään nykyinen päiväys ja pyynnön mukana tulleen parametrin id hashiin
    .update(new Date().toDateString() + req.params.id)
    //muutetaan tulos heksadecimaali muotoon (eli 0-9 ja a-f)
    .digest('hex')

    //palautetaan hex muotoinen hashi takaisin selaimelle
    res.send(hash)
 });

 //palvelin kuuntelee argumentin mukana tullutta porttia
app.listen(process.argv[2])