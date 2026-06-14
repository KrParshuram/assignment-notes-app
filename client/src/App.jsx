import { useEffect, useState } from "react";
import NoteForm from "./components/NoteForm";
import NoteList from "./components/NoteList";

const API = "http://localhost:5000/notes";

function App() {
  const [notes, setNotes] = useState([]);

  const [editingNote, setEditingNote] = useState(null);

  const [selectedNote, setSelectedNote] = useState(null);

function selectNote(note){

    setSelectedNote(note);
  }


async function fetchNotes() {

    const res = await fetch(API);

    const data = await res.json();

    if(!Array.isArray(data)) {
      console.log("no data here" );
      
    }else{
        setNotes(data);
        console.log(data);
    }
    
}

useEffect(() => {
    fetchNotes();
}, []);

async function addNote(note) {

    await fetch(API,
    {
      method: "POST",

      headers: {
        "Content-Type": "application/json",
      },

      body: JSON.stringify(note),
    }
    );

    fetchNotes();
}

async function updateNote(note){

    await fetch(`${API}/${note.id}`, 
    {
      method: "PUT",

      headers: {
        "Content-Type": "application/json",
      },

      body: JSON.stringify(note),
    });

    setEditingNote(null);
    fetchNotes();
}




async function deleteNote(id) {
    await fetch(`${API}/${id}`, 
    {
      method: "DELETE",
    });

    setSelectedNote(null);
    fetchNotes();
}

return (
    <div className="max-w-2xl mx-auto p-6  flex flex-col flex justify-center">
      <h1 className="text-5xl text-blue-400 flex justify-center">Notes Application</h1>

      <NoteForm
        editingNote={editingNote}
        onAdd={addNote}
        onUpdate={updateNote}
      />

{/* showing the NoteList Component if we have notes and hiding it when user selects any particular note to edit or delete or see  */}

{
  notes && !selectedNote && (<NoteList
        notes={notes}
        // onEdit={setEditingNote}
        // onDelete={deleteNote}
        onSelect={selectNote}

      />)
}

{/* if user select any note -- showing that note only with edit and delete option  */}
{
  selectedNote && (
    <>
          <div
          key={selectedNote.id}
          className="border rounded-lg p-4 cursor-pointer hover:bg-gray-100 w-full "
          
        >
          <h3 className="text-xl font-semibold">
            {selectedNote.title}
          </h3>

          <div className="max-h-96 overflow-y-auto mt-2">
            <p className="break-words whitespace-pre-wrap">
              {selectedNote.content}
            </p>
          </div>

          <div className="flex gap-3 mt-4">
            <button
              onClick={(e) => {
                e.stopPropagation();
                setEditingNote(selectedNote);
                setSelectedNote(null);
              }}
              className="px-4 py-2 bg-blue-500 text-white rounded"
            >
              Edit
            </button>

            <button
              onClick={(e) => {
                e.stopPropagation();
                deleteNote(selectedNote.id);
                setSelectedNote(null);
              }}
              className="px-4 py-2 bg-red-500 text-white rounded"
            >
              Delete
            </button>
          </div>
        </div>
    </>
  )
}

      
    </div>
  );
}

export default App;