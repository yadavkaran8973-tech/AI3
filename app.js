const express=require('express');
const multer=require('multer');
const cors=require('cors');

const app=express();
const upload=multer({dest:'uploads/'});

app.use(cors());
app.use(express.json());

app.post('/generate', upload.single('image'), async(req,res)=>{
 const prompt=req.body.prompt;

 // Add AI image generation API here

 res.json({
   success:true,
   prompt,
   uploaded:req.file?.filename || null
 });
});

app.listen(5000,()=>console.log('Server running'));
