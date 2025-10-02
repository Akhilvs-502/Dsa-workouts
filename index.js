



app.use((req,res,next)=>{
    if(req.methord!="DElETE"){
        next()
    }
    res.status(403).json({meassage:"secured"})
})