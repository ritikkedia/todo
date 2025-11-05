const express=require("express");const mongoose=require("mongoose");const cors=require("cors");const Todo=require("./model/TodoModel")
const app=express();app.use(cors());app.use(express.json());
 mongoose.connect('mongodb://127.0.0.1:27017/test');
 app.post('/add',(req,res)=>{
    const {task}=req.body
    Todo.create({task:task})
 .then(result=>res.json(result))
.catch(err=>res.json(err))
})
app.get('/get',(req,res)=>{
Todo.find().then(result=>res.json(result))
.catch(err=>res.json(err))
})
app.put('/update/:id', (req, res) => {
  const { id } = req.params;
  const { task, completed } = req.body;

  Todo.findByIdAndUpdate(id,req.body, { new: true })
    .then(result => res.json(result))
    .catch(err => res.json(err));
});
app.delete('/delete/:id', (req, res) => {
  const { id } = req.params;

  Todo.findByIdAndDelete(id)
    .then(result => res.json({ message: "Deleted successfully", result }))
    .catch(err => res.json(err));
});
app.listen(3000,()=>console.log('server is running'))