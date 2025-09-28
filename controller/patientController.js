const patient = require('../model/patient')

//get all patients records
const GetPatient = async (req,res) =>{
    try {
        const patients = await patient.find()
        res.status(200).json(patients)
    } catch (error) {
        res.status(500).json({message: error.message})
    }
}

//create a new patient record 
const AddPatient = async (req,res) =>{
    try {
        const newPatient = await patient.create(req.body)
        res.status(201).json(newPatient)
    } catch (error) {
        res.status(400).json({message: error.message})
    }
}

//update a patient record 
const UpdatePatient = async(req,res) =>{
    try {
        const updatedPatient = await patient.findByIdAndUpdate(req.params.id,req.body,{new: true , runValidators: true})
        if(!updatedPatient){
            return res.status(404).json({message : 'item not found'})
        }
        res.status(200).json(updatedPatient)
    } catch (error) {
        res.status(400).json({message : error.message})
    }
}

//delete a patient record
const DeletePatient = async (req,res) =>{
    try {
        const deletedPatient = await patient.findByIdAndDelete(req.params.id)
        if(!deletedPatient){
            return res.status(404).json({message: 'item not found'})
        }
        res.status(204).send()
    } catch (error) {
        res.status(400).json({message : error.message})
    }
}

module.exports={GetPatient,AddPatient,UpdatePatient,DeletePatient}