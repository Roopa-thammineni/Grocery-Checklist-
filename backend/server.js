import express from 'express';
import mongoose from 'mongoose';
import cors from 'cors';

const app=express();

app.use(express.json());
app.use(cors());

mongoose.connect("mongodb://127.0.0.1:27017/groceryDB")
  .then(() => console.log("MongoDB Connected"))
  .catch(err => console.log(err));


const grocerySchema=new mongoose.Schema({
    item:String,
    quantity:Number
})

const Grocery=mongoose.model("Grocery",grocerySchema);

app.get('/api/groceries',async(req,res)=>{

  const groceries=await Grocery.find();
  res.json(groceries);
})

app.post('/api/groceries',async(req,res)=>{
  const{item,quantity}=req.body;
  const newGrocery=new Grocery({item,quantity});
  await newGrocery.save();
  res.json(newGrocery);
})

app.put('/api/groceries/:id',async(req,res)=>{
  const{id}=req.params;
  const{item,quantity}=req.body;
  const updatedGrocery=await Grocery.findByIdAndUpdate(
    id,
    {item,quantity},
    {new:true}
  )
  res.json(updatedGrocery);
})


app.delete("/api/groceries/:id", async (req, res) => {
  const { id } = req.params;
  await Grocery.findByIdAndDelete(id);
  res.json({ message: "Deleted successfully" });
});

const PORT=5000;
app.listen(PORT,()=>console.log(`http://localhost:${PORT}`));
