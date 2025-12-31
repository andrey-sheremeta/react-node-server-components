import express from 'express';
const app = express()
const port = 5200;

app.use((req, res, next) => {
    console.log(JSON.stringify(req.headers));
    console.log('---------- request URL ', req.url);
    const time = new Date();
    console.log(`time-- ${time.getHours()}:${time.getMinutes()}:${time.getSeconds()}`);
    next();
})
app.listen(port, () => {
    console.log(`Example app listening at http://localhost:${port}`)
})
