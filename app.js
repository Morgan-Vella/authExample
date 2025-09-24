import  express  from 'express'
import  jwt  from "jsonwebtoken"

const app = express(); // intitializing our app variable using 'express'

//FORMAT OF TOKEN
// Authorization: Bearer <access_token>
// we need to take this token out in order to use it

//Verify Token
const verifyToken = (req, res, next) => {
    //get auth header value
    const bearerHeader = req.headers['authorization']
    // Check if Bearer is undefined
    if(typeof bearerHeader !== 'undefined' ) {
        // Split at the space
        const bearer = bearerHeader.split(' ');
        // Get token from array
        const bearerToken = bearer[1];
        //set the token
        req.token = bearerToken;
        next(); 
    } else {
        //forbidden
        res.sendStatus(403);    
    }
}

app.get("/api", (req, res) => {
    res.json({
        message: "welcome to the api"
    })
});

app.post("/api/posts", verifyToken, (req, res) => {
    jwt.verify(req.token, "secretkey", (err, authData ) => {
        if(err){ 
            res.status(403);
        } else {
            res.json({
                message: 'Post created...', 
                authData
            })
        }
    })
})

app.post('/api/login', (req, res) => { // We need a way to get our token in order to protect the routes that we want to protect
    // Mock User
    const user = {
        id: 1,
        username: 'brad',
        email: 'brad@gmail.com'
    }
    jwt.sign({user: user}, 'secretkey', {expiresIn: "30s"}, (err, token) => {
        res.json({
            token: token
        })
    });
})


app.listen(8000, () => console.log("server started on port 8000"));