module.exports=(req,res,next)=>{


if(!req.body.title)

{

return res.status(400).json({

success:false,

message:"Title is required"

});


}


next();

}