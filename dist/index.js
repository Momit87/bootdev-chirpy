import express from 'express';
const app = express();
//Set the server to listen on port 8080 using the .listen() method, passing in the port as the first argument.
app.listen(8080, () => {
    console.log('Server is running on http://localhost:8080');
});
