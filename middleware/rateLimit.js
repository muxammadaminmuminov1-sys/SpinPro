const limit = {}

module.exports = (req,res,next)=>{
  const id = req.body.id || req.params.id

  if(!limit[id]) limit[id] = 0

  limit[id]++

  if(limit[id] > 10){
    return res.json({error:"Too many requests"})
  }

  setTimeout(()=>limit[id]--, 3000)

  next()
}