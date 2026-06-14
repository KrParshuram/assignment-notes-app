function NoteList({ notes, onSelect, onEdit, onDelete }) {
  return (
    <div className="w-full flex flex-col gap-4">
      {notes.map((note) => (
        <div
          key={note.id}
          className="border rounded-lg p-4 cursor-pointer hover:bg-gray-100"
          onClick={() => onSelect(note)}
        >
          <h3 className="text-xl font-semibold">
            {note.title}
          </h3>

          <p>{note.content.slice(0, 60)}...</p>

          {/* <div className="flex gap-3 mt-4">
            <button
              onClick={(e) => {
                e.stopPropagation();
                onEdit(note);
              }}
              className="px-4 py-2 bg-blue-500 text-white rounded"
            >
              Edit
            </button>

            <button
              onClick={(e) => {
                e.stopPropagation();
                onDelete(note.id);
              }}
              className="px-4 py-2 bg-red-500 text-white rounded"
            >
              Delete
            </button>
          </div> */}
        </div>
      ))}
    </div>
  );
}

export default NoteList;