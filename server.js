const express = require("express")
const mongoose = require("mongoose")
const dotenv = require("dotenv")
dotenv.config()
// create an instance for express
const app = express()
// to use express data in json format
app.use(express.json())
// to establish mongodb connection
mongoose
.connect(process.env.MONGO_URI)
.then(()=>console.log("Databse connected"))
.catch(err => console.error(err))

// app.get('/',(req,res)=>{
//     res.send("Hi How Are YOU!")
// })
// create new schema for define the input data ant type
const blogSchema = new mongoose.Schema(
    {
        title : {type:String,required:true},
        author : {type:String,required:true},
        content : {type:String,required:true}
    }
)

// create model for schema
const Blog = mongoose.model("blog",blogSchema)

// apply the crud operation on blog 

//add blog using POST method
app.post('/',async(req,res)=>{
    console.log("Request Body",req.body)
    try {
        const myBlog = await Blog.create(req.body)
        res.status(201).json(myBlog)

    } catch (error) {
        res.status(400).json({error:error.message})
        
    }
})
//to get all the blogs from mongo using express
app.get('/',async(req,res)=>{
    const {author} = req.query;
    const allBlogs = await Blog.find({author})
    res.json(allBlogs)
})
//to get  by id
app.get('/:id', async (req, res) => {
        const Blogs = await Blog.findById(req.params.id);
        res.json(Blogs);
})

//delete the blog by id
app.delete('/:id',async (req , res) =>{
    await Blog.findByIdAndDelete(req.params.id)
    res.json({msg:"Blog deleted"})
})

//update blog by id
app.put('/:id',async (req , res)=>{
    const updateBlog = await Blog.findByIdAndUpdate(
       req.params.id,
       req.body,
       {new:true}
    )
  res.json(updateBlog)
})

//to run the application on port
app.listen(process.env.PORT,()=>{
    console.log("Server running")
})