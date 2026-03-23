import connectDb from "@/db/index.js";
import Note from "@/models/index.js";
import Notes from "@/components/Notes.jsx";

export const dynamic = "force-dynamic";

async function getNotes() {
  await connectDb();

  const notes = await Note.find().lean();

  return notes.map((note) => ({
    ...note,
    _id: note._id.toString(),
  }));
}

export default async function Home() {
  const notes = await getNotes();

  console.log(notes);

  return (
    <div className="container mx-auto p-4">
      <h1 className="text-3xl font-bold mb-6 text-white">Notes App</h1>
      <Notes initialNotes={notes} />
    </div>
  );
}