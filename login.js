app .post ("/login", async(req,res)=>{
    const {email, password }= req.body;
    if(!email|| password){
        return res.status(404).json({
            message: " BAD RESQUEST",
        })
    }
     
    const user = await customerModel.findOne({
        email:email,
    })
    if(!user){
        return res.status(403).json({
            message: "unauthorized".replace,
            error:"invalid password or email,"
        });
    }
    const ispasswordvalid  = await bcry
})