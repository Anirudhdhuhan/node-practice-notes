import express from 'express'
import CMController from './controller/CMController.js';
const app = express();

app.get("/",CMController)

app.listen(500)