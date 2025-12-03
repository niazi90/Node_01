const express=require('express');
const app=express();
const path=require('path');
const indexRouter=require('./routes/index');
const bodyParser=require('body-parser');
app.use(bodyParser.urlencoded({extended:false}));
app.use(express.static(path.join(process.cwd(),'public')));

app.set('view engine','ejs')
app.set('views','views');
app.use('/',indexRouter);
app.listen(4000);










app.listen(3000);