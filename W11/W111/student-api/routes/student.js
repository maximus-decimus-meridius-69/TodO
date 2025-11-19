const express=  require('express');
const fs=require('fs')
const path=require('path')
const router=express.Router()
const authenticateToken=require('../middleware/authMiddleware')

const dataPath=path.join(__dirname,'../data/students.json')

function getStudentData(){
    const jsonData=fs.readFileSync(dataPath)
    return JSON.parse(jsonData)
}

function saveStudentData(data){
    fs.writeFileSync(dataPath,JSON.stringify(data,null,2))
}

router.get('/',authenticateToken,(req,res)=>{
    const students=getStudentData()
    res.json(students)
})

router.get('/:id',authenticateToken,(req,res)=>{
    const students=getStudentData()
    const student=students.find(s=>s.id===parseInt(req.params.id))
    if(student) res.json(student)
    else res.json({message:'Student not found'})
})

router.post('/',authenticateToken,(req,res)=>{
    const students=getStudentData()
    const newStudent={id:students.length+1,...req.body}
    students.push(newStudent)
    saveStudentData(students)
    res.json(newStudent)
})

router.put('/:id',authenticateToken,(req,res)=>{
    const students=getStudentData()
    const index=students.findIndex(s=>s.id===parseInt(req.params.id))
    if(index!==-1){
        students[index]={id:parseInt(req.params.id),...req.body}
        saveStudentData(students)
        res.json(students[index])
    }
})

router.delete('/:id',authenticateToken,(req,res)=>{
    let students=getStudentData()
    const index=students.findIndex(s=>s.id===parseInt(req.params.id))
    if(index!==-1){
        students=students.filter(s=>s.id!==parseInt(req.params.id))
        saveStudentData(students)
        res.json({message:'Student deleted successfully'})
    }
})

module.exports=router