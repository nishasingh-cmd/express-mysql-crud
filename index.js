const express = require("express");
const app = express();
const port = 3000;
const path = require("path")
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));
app.use(express.static(path.join(__dirname, "public")));
app.use(express.urlencoded({ extended : true }));
app.use(express.json());

const methodOverride = require('method-override');
app.use(methodOverride('_method'));

const { v4: uuidv4 } = require("uuid");

const { faker } = require("@faker-js/faker");
let randomUser = () =>{
    return [
    faker.string.uuid(),
    faker.internet.username(),
    faker.internet.email(),
    faker.internet.password(),
    ];
}

const mysql = require("mysql2");
const connection = mysql.createConnection({
    host : 'localhost',
    user : 'root',
    password : 'root',
    database : 'nodewithDB',
})

let q = `Insert into users (id, username, email, password) values ?`;
let data = [];
for(let i =1; i<=10; i++) {
 data.push(randomUser());
}

connection.query(q, [data], (error, result) => {
    try {
        if(error) throw error;
        console.log(result);
    }
    catch(error) {
        console.log(error);
    }
})

//TO SEE NUMBER OF USER
app.get("/", (req, res) => {
    let q = `select count(*) from users`;
     connection.query(q, (error, result) => {
    try {
        if(error) throw error;
        let count = result[0]["count(*)"];
        res.render("home.ejs", { count });
    }
    catch(error) {
        console.log(error);
    }
})
})
//TO CREATE NEW DB
app.get("/users/new", (req, res)=> {
    res.render("new.ejs")
})

//TO UPDATE DATA IN DB
app.post("/users/new", (req, res)=>{
    let id = uuidv4();
   let { username, email, password } = req.body;
   let data = [[id, username, email, password]];
   let q = `INSERT INTO users (id, username, email, password) VALUES ?`
   try {
    connection.query(q, [data], (error, result)=> {
    if(error) throw error;
    res.redirect("/users")
   })
   } catch(error) {
    console.log(error)
   }
   
})

//TO READ ALL USERS
app.get("/users", (req, res) => {
   let q = `select * from users`;
     connection.query(q, (error, result) => {
    try {
        if(error) throw error;
        let users = result;
        res.render("users.ejs", { users });
    }
    catch(error) {
        console.log(error);
    }
}) 
})

//TO UPDATE DATA
app.get("/users/:id/edit", (req, res) => {
    let { id } = req.params;
    let q = `select * from users where id = '${id}'`;
     connection.query(q, (error, result) => {
    try {
        if(error) throw error;
        let users = result[0];
        res.render("edit.ejs", { users })
    }
    catch(error) {
        console.log(error);
    }
})
})
//TO UPDATE DB
app.patch("/users/:id", (req, res)=> {
    let { id } = req.params;
    let {username : newUsername, password : formPassword } = req.body;
   let q = `select * from users where id = '${id}'`;
     connection.query(q, (error, result) => {
    try {
        if(error) throw error;
        let users = result[0];
        if(formPassword===users.password) {
        let q = `update users set username = '${newUsername}' where id = '${id}'`;
             connection.query(q, (error, result) => {
                try {
                    if(error) throw error;
                    res.redirect("/users");
                }
                catch(error) {
                    console.log(error);
                }
            })
        }
        else {
            res.send("<h1> WRONG PASSWORD ENTERED </h1>")
        }
    }
    catch(error) {
        console.log(error);
    }
})
})
//TO DELETE THE DATA
app.get("/users/:id/delete", (req, res) => {
    let { id } = req.params;
    res.render("remove.ejs", { id })
})

//TO UPDATE THE DB 
app.delete("/users/:id", (req, res) => {
    let { id } = req.params;
    let {email : formEmail, password : formPassword } = req.body;
    let q = `select * from users where id = '${id}'`;
     connection.query(q, (error, result) => {
    try {
        if(error) throw error;
        let users = result[0];
        if((formEmail===users.email) && (formPassword===users.password)) {
        let q = `delete from users where id = '${id}'`;
            connection.query(q, (error, result) => {
            try {
                if(error) throw error;
                res.redirect("/users");
            }
            catch(error) {
                console.log(error);
            }
            })
        }
        else {
            res.send("<h1> WRONG CREDENTIALS ENTERED </h1>")
        }
    }
    catch(error) {
        console.log(error);
    }
})
})
app.listen(port, ()=> {
    console.log(`app is listening to port ${port}`)
})

