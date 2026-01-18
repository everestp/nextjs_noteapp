"use client";

import React, { useState } from "react";
import toast from "react-hot-toast";

const NoteClient = ({ intialNotes }) => {
  const [notes, setNotes] = useState(intialNotes);
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [editingNoteId, setEditingNoteId] = useState(null);

  // Create Note
  const createNote = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    try {
      const response = await fetch("/api/notes", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ title, content }),
      });
      const result = await response.json();
      if (result.sucess) {
        setNotes([result.data, ...notes]);
        toast.success("Notes created sucessfully")
        setTitle("");
        setContent("");
      }
    } catch (error) {
      console.log("Error creating a note", error);
      toast.error("Something went wrong")
    } finally {
      setIsLoading(false);
    }
  };

  // Delete Note
  const deleteNote = async (id) => {
    
    try {
      const res = await fetch(`/api/notes/${id}`, { method: "DELETE" });
      const result = await res.json();
      if (result.success) {
        setNotes(notes.filter((note) => note._id !== id));
        toast.success("Note delete Sucessfully")
      }
    } catch (error) {
    
        toast.error("Something went wrong")
    }
  };

  // Start Editing
  const startEdit = (note) => {
    setEditingNoteId(note._id);
    setTitle(note.title);
    setContent(note.content);
  };

  // Save Edited Note
  const saveEdit = async (e) => {
    e.preventDefault();
    if (!editingNoteId) return;
    try {
      const res = await fetch(`/api/notes/${editingNoteId}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ title, content }),
      });
      const result = await res.json();
      if (result.success) {
        setNotes(notes.map((note) => (note._id === editingNoteId ? result.data : note)));
          toast.success("Note update Sucessfully")
        setEditingNoteId(null);
        setTitle("");
        setContent("");
      }
    } catch (error) {
      console.log("Error editing note", error);
         toast.error("Something went wrong")
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* Note Form */}
      <form
        onSubmit={editingNoteId ? saveEdit : createNote}
        className="bg-white p-6 rounded-xl shadow-lg border border-gray-200"
      >
        <h2 className="text-2xl font-bold text-gray-800 mb-4">
          {editingNoteId ? "Edit Note" : "Create a New Note"}
        </h2>
        <div className="space-y-4">
          <input
            type="text"
            value={title}
            placeholder="Note Title"
            className="w-full p-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500 text-gray-800"
            required
            onChange={(e) => setTitle(e.target.value)}
          />
          <textarea
            value={content}
            placeholder="Note Content"
            className="w-full p-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500 text-gray-800"
            required
            rows={4}
            onChange={(e) => setContent(e.target.value)}
          />
          <button
            type="submit"
            disabled={isLoading}
            className="bg-indigo-500 text-white px-6 py-2 rounded-md hover:bg-indigo-600 disabled:opacity-50"
          >
            {isLoading ? (editingNoteId ? "Saving..." : "Creating...") : editingNoteId ? "Save Note" : "Create Note"}
          </button>
          {editingNoteId && (
            <button
              type="button"
              onClick={() => {
                setEditingNoteId(null);
                setTitle("");
                setContent("");
              }}
              className="ml-2 px-6 py-2 border border-gray-300 rounded-md hover:bg-gray-100"
            >
              Cancel
            </button>
          )}
        </div>
      </form>

      {/* Notes Grid */}
      {notes.length === 0 ? (
        <p className="text-gray-500 text-center">No notes yet.</p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {notes.map((note) => (
            <div
              key={note._id}
              className="bg-gradient-to-tr from-white to-gray-50 border border-gray-200 p-4 rounded-xl shadow hover:shadow-lg transition-shadow duration-200 flex flex-col justify-between"
            >
              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">{note.title}</h3>
                <p className="text-gray-700">{note.content}</p>
              </div>
              <div className="mt-4 flex justify-end space-x-2">
                <button
                  onClick={() => startEdit(note)}
                  className="px-3 py-1 bg-yellow-400 text-white rounded-md hover:bg-yellow-500"
                >
                  Edit
                </button>
                <button
                  onClick={() => deleteNote(note._id)}
                  className="px-3 py-1 bg-red-500 text-white rounded-md hover:bg-red-600"
                >
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default NoteClient;
