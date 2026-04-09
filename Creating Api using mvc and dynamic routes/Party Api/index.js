import express from 'express'
import partyController from './controller/partyController.js';
const app = express();

app.get("/",partyController)

app.listen(200);