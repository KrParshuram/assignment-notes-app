import express from "express";
import fs from "fs";
import cors from "cors"
const app = express();
const PORT = 5000;

app.use(cors());
app.use(express.json());

const filepath = './data.json';

let data = JSON.parse(fs.readFileSync(filepath));




    

// adding a routes to get this working 
//app.anyMethod(path, function) 

app.post('/notes' , (req, res) => {

    if(!req.body.title || !req.body.content){
        res.status(400).json({error : 'creating an empty note , pls add details !'})
    }else{

        const note = {
        // using nextId as a separate - to track ids --
        id : data.nextId ,
        "title" : req.body.title , 
        "content" : req.body.content
        }

    

        

        console.log(note);
        try{
            data.notes.push(note);
            // increment the nextId 
            data.nextId = data.nextId + 1;
            console.log(data.notes);
            fs.writeFileSync(filepath, JSON.stringify(data));  
            
            res.status(201).json({
                message : "note created"
            });
        }catch{
            res.status(500).json({error : ' Error While saving note'})
        }
        }

    


    
} )


app.get('/notes' , (req , res) => {

    if(!data.notes.length){
        return res.status(200).json({
  "notes": []
});
    }else{
        res.status(200).json(data.notes);
    }

    
})

app.get('/notes/:id' , (req , res) => {

    const id = Number(req.params.id);

    const note = data.notes.filter(a => a.id == id);

    if(!note.length){
        return res.status(404).json({ error: 'Post not found' });
    }else{
        res.status(200).json({
        note
    })
    }

    
})


app.put("/notes/:id", (req, res) => {
  const id = Number(req.params.id);

  const note = data.notes.find((note) => note.id === id);

  if (!note) {
    return res.status(404).json({
      error: "Note not found",
    });
  }

  note.title = req.body.title;
  note.content = req.body.content;

  fs.writeFileSync(filepath, JSON.stringify(data));

  res.json(note);
});

app.delete('/notes/:id' , (req, res) => {
    const id = Number(req.params.id);

    const note = data.notes.find(a => a.id == id);

    if(!note){
        res.status(400).json({error: " no post with that is there to get deleted"})
    }else{
        data.notes = data.notes.filter(a => a.id != id);

        
        fs.writeFileSync(filepath, JSON.stringify(data));  

        res.status(200).json(
            data.notes
        )
    }

})




app.listen(PORT , (error) => {

    if(!error){
        console.log("server is successfully running at PORT"+ PORT );
    }else {
        console.log("theree is some error dude");
    }
});