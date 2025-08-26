import express from "express";

const app = express();
let users = [{
  "id": 1,
  "name": "Ebuka",
  "email": "ebuka@example.com"
}]
app.get("/", (req, res) => {
  res.send("HELLO API");
});

app.get("/user", (req, res) => {
  res.send("Welcome to the Users API 🚀");
});

app.use(express.json());

app.get("/users", (req, res) => {
  res.json(users);
});
app.post("/users", (req, res) => {
  const newUser = req.body;   
  users.push(newUser);        
  res.status(201).json(newUser); 
});

const Port = 3000;

app.listen(Port, () => {
  console.log(`Server is running http://localhost:${Port}`);
});
