//tuodaan express-moduuli
const express = require('express')
//luodaan express-palvelin
const app = express()
//tuodaan fs-moduuli
const fs = require('fs')

//luodaan GET-reitti /books
app.get('/books', function(req, res){
    
    //Luetaan argumenttina saatu tiedosto
    fs.readFile(process.argv[3], 'utf-8', function(err, data){
        //jos tiedostoa ei ole, tai se on tyhjä, mennään etiäpäin
        if (err) {
            return
        }
        else {
        //muutoin käydään data läpi ja tallennetaan muuttujaan
        const object = JSON.parse(data) 
        //palautetaan data selaimelle JSON muodossa
        res.json(object)
        }
    })
})

//palvelin kuuntelee argumenttina saatua porttia
app.listen(process.argv[2])