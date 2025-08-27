const express = require('express')
const router = express.Router();
const auth= require('../middleware/auth')
const Task = require('../models/Task')


router.get('/', auth, async(req,res)=>{
    try{
        const tasks = await Task.find({user: req.user.id}).sort({date: -1});
        res.status(201).json(tasks);
    }catch(err){
        console.log(err.message);
        res.status(500).send('Server Error');
    }
});

router.post('/',auth, async(req, res)=>{
    const { tittle, description, status } = req.body;
    try{
        const newTask = new Task({
            tittle,
            description,
            status,
            user:req.user.id,
        });
        const task = await newTask.save();
        res.json(task);
    }
    catch(err){
        console.log(err.message);
        res.status(500).send('Server Error');
    }
});

router.put('/:id', auth, async(req,res)=>{
    const {tittle, description, status} = req.body;
    const taskFields = {};
    if (tittle) taskFields.tittle = tittle;
    if(description) taskFields.description = description;
    if(status) taskFields.status = status;

    try{
        let task = await Task.findById(req.params.id);
        if(!task) return res.status(404).json({msg:'Task not found'});

        task = await Task.findByIdAndUpdate(req.params.id, {$set: taskFields},{new:true});
        res.json(task);
    }
    catch(err){
         console.log(err.message);
        res.status(500).send('Server Error');
    }
});

router.delete('/:id',auth, async(req, res)=>{
    
     try{
        let task = await Task.findById(req.params.id);
        if(!task) return res.status(404).json({msg:'Task not found'});

      

         await Task.findByIdAndDelete(req.params.id);
        res.json({msg:'Task removed'}); 
    }
    catch(err){
        console.log(err.message);
        res.status(500).send('Server Error');
    }
});

module.exports = router