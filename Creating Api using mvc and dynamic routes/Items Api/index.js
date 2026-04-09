import express from 'express'
import itemDataPage from './controller/itemController.js'
const app = express();

app.get("/",itemDataPage)

app.listen(100);