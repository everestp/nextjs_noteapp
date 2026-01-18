import NoteClient from "@/components/NoteClient";
import dbConnect from "@/lib/db";
import Note from "@/models/Note";
import Image from "next/image";

  async function getNotes(){
    await dbConnect()
    const notes = await Note.find({}).lean()
    console.log("This is the note from db",notes)
     return notes.map((note)=>({
        ...note,
        _id:note._id.toString()
     }))
  }
export default async function Home() {
  const notes = await getNotes()

  return (
   <div className="container mx-auto p-4">
<h1 className="text-3xl font-bold mb-6">Notes App</h1>
<NoteClient intialNotes={notes}/>


   </div>
  );
}
