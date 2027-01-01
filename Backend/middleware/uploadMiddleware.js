import multer from "multer"

const storage=multer.memoryStorage()


const upload=multer({
    storage:storage,

    limits:{
        fileSize:5*1024*1024
    },

    filefilter:(req,file,cb)=>{
        if(file.mimetype === "application/pdf"){
            cb(null,true)
        }else{
            cb(new Error("only pdf files are allowed"))
        }
    }
})

export default upload