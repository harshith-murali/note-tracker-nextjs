"use client";

import React, { useState } from "react";
import toast from "react-hot-toast";

const Notes = ({ initialNotes }) => {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [loading, setLoading] = useState(false);
  const [notes, setNotes] = useState(initialNotes ?? []);
  const [editingNoteId, setEditingNoteId] = useState(null);
  const [editingTitle, setEditingTitle] = useState("");
  const [editingContent, setEditingContent] = useState("");

  const createNote = async (e) => {
    e.preventDefault();

    if (!title.trim() || !content.trim()) return;

    setLoading(true);

    try {
      const response = await fetch("/api/notes", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ title, content }),
      });

      const data = await response.json();
      setNotes((prev) => [data.data, ...prev]);
    toast.success("Notes created successfully")
      setTitle("");
      setContent("");
    } catch (error) {
      console.log("Error creating note:", error);
      toast.error("Something went wrong")
    } finally {
      setLoading(false);
    }
  };

  const startEditing = (note) => {
    setEditingNoteId(note._id);
    setEditingTitle(note.title);
    setEditingContent(note.content);
  }

  const cancelEditing = () => {
    setEditingNoteId(null);
    setEditingTitle("");
    setEditingContent("");
  }

  const updateNote = async (id) => {
    setLoading(true);

    if(!editingTitle.trim() || !editingContent.trim()) return;

    try{
      const response = await fetch(`/api/notes/${id}` , {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ title: editingTitle, content: editingContent }),
      })

      const result = await response.json()

      if(result.success){
        setNotes(notes.map((note)=> note._id === id ? result.data : note))
        toast.success("Note updated Successfully")
        setEditingContent("");
        setEditingTitle("");
        setEditingNoteId(null);
        cancelEditing()
      }
    }catch(error){
      console.log("Error updating node" , error)
      toast.error("Something went wrong")
    }finally{
      setLoading(false);
    }
  }




  const deleteNote = async (id) => {
    try{
      const response = await fetch(`/api/notes/${id}` , {
        method: "DELETE",
      })

      const result = await response.json()

      if(result.success){
        setNotes(notes.filter((note)=>note._id !== id))
        toast.success("Note deleted Successfully")
      }
    }catch(error){
      console.log("Error deleteing node" , error)
      toast.error("Something went wrong")
    }
  }

  return (
    <div className="space-y-6">
      {/* Form */}
      <form className="bg-white p-6 rounded-lg shadow-md" onSubmit={createNote}>
        <h2 className="font-bold text-2xl mb-4">Create New Note</h2>

        <div className="space-y-4">
          <input
            type="text"
            className="w-full p-3 border border-gray-500 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400"
            value={title}
            placeholder="Note Title"
            required
            onChange={(e) => setTitle(e.target.value)}
          />

          <textarea
            placeholder="Note Content"
            value={content}
            onChange={(e) => setContent(e.target.value)}
            rows={4}
            className="w-full p-3 border border-gray-500 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400"
          />

          <button
            className="bg-blue-500 text-white px-6 py-2 rounded-md hover:bg-blue-600 opacity-80"
            type="submit"
            disabled={loading}
          >
            {loading ? "Creating..." : "Create note"}
          </button>
        </div>
      </form>

      {/* Notes List */}
      <div className="space-y-4">
        {notes.length === 0 ? (
          <p className="text-gray-500">
            No notes found. Create your first note!
          </p>
        ) : (
          notes.map((note) => (
            <div key={note._id} className="bg-white p-4 rounded-lg shadow-md">
              {
                editingNoteId === note._id ? (
                  <div className="space-y-4">
                    <input
                      type="text"
                      className="w-full p-3 border border-gray-500 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400"
                      value={editingTitle}
                      placeholder="Note Title"
                      required
                      onChange={(e) => setEditingTitle(e.target.value)}
                    />

                    <textarea
                      placeholder="Note Content"
                      value={editingContent}
                      onChange={(e) => setEditingContent(e.target.value)}
                      rows={4}
                      className="w-full p-3 border border-gray-500 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400"
                    />

                    <div>
                      <button className="bg-green-500 text-white px-4 py-2 rounded-md hover:bg-green-600 opacity-80 mr-2"
                        onClick={()=>updateNote(note._id)}
                        disabled={loading}
                      >
                        Update
                      </button>
                      <button className="bg-gray-500 text-white px-4 py-2 rounded-md hover:bg-gray-600 opacity-80"
                        onClick={()=>setEditingNoteId(null)}
                        disabled={loading}
                      >
                        Cancel
                      </button>
                    </div>
                  </div>
                ) : (
                  <>
                    <h3 className="font-bold text-xl mb-2">{note.title}</h3>
                    <p>{note.content}</p>
                  </>
                )
              }
              <div className="mt-3">
                <button className="bg-green-500 text-white px-4 py-2 rounded-md hover:bg-green-600 opacity-80 mr-2"
                  onClick={()=>startEditing(note)}
                >
                  Edit
                </button>
                <button className="bg-red-500 text-white px-4 py-2 rounded-md hover:bg-red-600 opacity-80"
                  onClick={()=>deleteNote(note._id)}
                >
                  Delete
                </button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default Notes;