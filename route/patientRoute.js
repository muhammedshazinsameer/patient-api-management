const express = require('express')
const Route = express.Router()

const {GetPatient,AddPatient,UpdatePatient,DeletePatient} = require('../controller/patientController')

Route.get('/',GetPatient)
Route.post('/',AddPatient)
Route.put('/:id',UpdatePatient)
Route.delete('/:id',DeletePatient)

module.exports=Route;
