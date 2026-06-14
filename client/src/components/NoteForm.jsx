import { useEffect, useState } from "react";

function NoteForm({ editingNote, onAdd, onUpdate }) {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");



//editingNote Change -- useEffect Runs -- Form title and content -- gets updated
  useEffect(() => {
    if (editingNote) {
      setTitle(editingNote.title);
      setContent(editingNote.content);
    } else {
      setTitle("");
      setContent("");
    }
  }, [editingNote]);



  //if editingNote -- take their id and run onUpdate function of app.jsx otherwise onAdd function 
  function handleSubmit(e) {
    e.preventDefault();

    const note = {
      id: editingNote?.id,
      title,
      content,
    };

    if (editingNote) {
      onUpdate(note);
    } else {
      onAdd(note);
    }

    setTitle("");
    setContent("");
  }



  return (
    <form onSubmit={handleSubmit} className=" p-6">
      <input className="w-full min-h-[40px] rounded-lg border text-black-900 placeholder-black-400"
        placeholder="Title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />

      <br /><br />

      <textarea
        placeholder="content"
        value={content}
        onChange={(e) => setContent(e.target.value)}
        className ="w-full min-h-[100px] rounded-lg border text-black-900 placeholder-black-400"
      />

      <br /><br />

      <button type="submit" className="px-5 py-2.5 bg-blue-200 hover:bg-blue-700 rounded-lg">
        {editingNote ? "Update Note" : "Add Note"}
      </button>
    </form>
  );
}

export default NoteForm;