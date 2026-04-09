import express from 'express'
import inwardItemController from './controller/inwardItemController.js';
const app = express();

app.get("/",inwardItemController)

app.listen(300)