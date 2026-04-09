import express from 'express'
import OutwardItemsController from './controller/OutwardItemsController.js';
const app = express()

app.get("",OutwardItemsController)
app.listen(400);