
const mongoose = require('mongoose')

const TaskSchema = new mongoose.Schema({
    user:{type:mongoose.Schema.Types.ObjectId, ref:'user'},
    tittle:{type:String, required:true},
    description:{type:String},
    status:{type: String,default:'To-Do'},
    date:{type:Date, default:Date.now},
});

module.exports = mongoose.model('task',TaskSchema);