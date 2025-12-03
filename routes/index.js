const express = require('express');
const path=require('path');
const router = express.Router();

router.get('/',(req,res)=>{
    res.render('form');
})
router.post('/submit',(req,res)=>{
    const username=req.body.username;
    const comment=req.body.comments;
    res.render('display',{username,comment});

});
module.exports=router;