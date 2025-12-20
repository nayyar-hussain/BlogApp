import mongoose, { model, models, Schema } from "mongoose";


const blogSchema : Schema = new Schema({
    userId : {type : mongoose.Types.ObjectId , ref : 'User'},
    title : {type : String , required : true},
    slug : {type : String , required : true , unique : true} ,
    description : {type : String , required : true},
    imageUrl : {type : String , required : true},
    publicId : {type : String , required : true},
})

const Blog = models.Blog || model('Blog' , blogSchema)
g
export default Blog