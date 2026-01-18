"use client";

import React, { useState } from "react";

const NoteClient = () => {
  const [title, settitle] = useState("");
  const [content, setcontent] = useState("");
  const [isloading, setIsloading] = useState(false);

  const createNote = async (e)=>{
     e.preventDefault()
     setIsloading(true)
     try {
        const response = await fetch("/api/notes",{
            method :"POST",
            headers :{"Content-Type":"application/json"},
            body : JSON.stringify({title , content})
        })
        const result = await response.json()
        console.log(result)
        setIsloading(false)

     } catch (error) {
        console.log("Error creating a note",error)

     }
  }
  return (
    <div className="space-y-6">
      <form onSubmit={createNote} action="" className="bg-white p-6 rounded-lg shadow-md">
        <h2 className="text-xl text-gray-800 font-semibold">
          Create a New Note
        </h2>
        <div className="space-y-4 ">
          <input
            type="text"
            value={title}
            placeholder="Note title"
            className="w-full p-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 text-gray-800"
            required
            onChange={(e) => settitle(e.target.value)}
          />
          <textarea
            type="text"
            value={content}
            placeholder="Note Content"
            className="w-full p-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 text-gray-800"
            required
            onChange={(e) => setcontent(e.target.value)}
            rows={4}
          />
          <button
            className="bg-blue-500 text-white px-6 py-2 rounded-md hover:bg-blue-600 disabled:opacity-50"
            type="Submit"
            disabled={isloading}
          >
            {isloading ? "Creating..." : "Create Note"}
          </button>
        </div>
      </form>
    </div>
  );
};

export default NoteClient;
