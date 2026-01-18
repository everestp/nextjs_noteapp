import mongoose from "mongoose";

const NoteSchema = new mongoose.Schema({
    title:{
        type :String,
        require : true,
         maxLength :100
    },
    content:{
          type :String,
        require : true,
         maxLength :100
    },
    createdAt:{
        type :Date,
        default: Date.now

    },
    updateAt :{
            type :Date,
        default: Date.now
    }
})

NoteSchema.pre("save", function () {
    this.updateAt = Date.now()
})




export default mongoose.models.Note || mongoose.model("Note", NoteSchema)