const express = require('express')
const bodyParser = require('body-parser')
const {Pool} = require('pg')

const app = express();
const port = 3000;

const pool = new Pool({
    user: 'postgres',
    host: 'localhost',
    database: 'newsletter',
    password: 'Daredevil3',
    port: 5432,
});

app.use(bodyParser.urlencoded({ extended: true}));
app.use(express.static('.'));

app.get('/', (req, res)=>{
    res.sendFile(__dirname + '/index.html');
})

app.post('/submit', async (req, res)=>{
    const { email } = req.body;

    try{
        const query = 'INSERT INTO users(email) VALUES($1)';
        await pool.query(query, [email]);
        res.send('You have successfully registered for newsletter');
    }
    catch (err){
        console.log(err);
        res.status(500).send('Error registering user!!')
    }
});

app.listen(port, ()=>{
    console.log('Server is running on port 3000')
});