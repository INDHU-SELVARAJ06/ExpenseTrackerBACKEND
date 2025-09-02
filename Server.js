const express = require("express")
const mongoose = require("mongoose")  // to link MongoDB
const cors = require("cors")
const app = express()
const PORT = 3333;
app.use(express.json());
app.use(cors())


mongoose.connect("mongodb+srv://indhuselvaraj06_db_user:Indhu2006@cluster0.7iiob2n.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0")
.then(()=>{
    console.log("Connected to MongoDB");
})
.catch((error)=>{
    console.log(error)
})

const expenseSchema = new mongoose.Schema({
    title:{
        type:String,
        required:true
    },
    amount:{
        type:Number,
        required: true
    }
})

const Expense = mongoose.model("Expense",expenseSchema);


app.get("/",(req,res)=>{
    res.send("Hello World");
});



// To add or Post all Expenses
app.post("/post",async (req,res)=>{
    console.log(req.body);
    try {
        const {title,amount} = req.body;
        const NewExpense = new Expense({
            title,
            amount
        })
        await NewExpense.save();
        res.json({message : "Expense created succesfully",express: NewExpense});
    } catch (error) {
        res.send({message: "Error creating expense",error: error.message});
        
    }
})


// Get all expenses
app.get("/get", async (req, res) => {
  try {
    const expenses = await Expense.find();
    res.json(expenses);
  } catch (error) {
    res.status(500).json({ message: "Error fetching expenses", error: error.message });
  }
});


app.delete("/delete/:id", async (req, res) => {
  try {
    const {id} = req.params;
    await Expense.findByIdAndDelete(id);
    res.json({message : "Expense deleted successfully"});
  } catch (error) {
    res.json({ message: "Error deleting expenses", error: error.message });
  }
});

app.listen(PORT ,()=>{
    console.log(`Server is running on port ${PORT}`)
});


