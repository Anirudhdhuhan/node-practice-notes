import express from "express";
import itemGetController from "./controller/Items/Get/ItemsGetController";
import partygetController from "./controller/Party/Get/PartygetController";
import inwardController from "./controller/Inward/GET/InwardController";
import outwardController from "./controller/Outward/GET/OutwardController";
import cmController from "./controller/Consumption_and_manufacturing/Get/CMController";
import cors from "cors";
import { dbConnection } from "./DB_Connection";
import itemPostController from "./controller/Items/Post/ItemsPostController";
import partypostController from "./controller/Party/Post/PartypostController";
import inwardpostcontroller from "./controller/Inward/POST/InwardPostController";
import outwardpostController from "./controller/Outward/POST/outwardpostController";
import cmpostController from "./controller/Consumption_and_manufacturing/Post/CmPostController";
import itemputcontroller from "./controller/Items/PUT/itemPutController";
import populateItemController from "./controller/Items/PUT/populateItemController";
import populatePartyController from "./controller/Party/Put/populatepartycontroller";
import partyputcontroller from "./controller/Party/Put/partyPutController";
import populateinwardcontroller from "./controller/Inward/PUT/populateInwardController";
import inwardputcontroller from "./controller/Inward/PUT/inwardPutController";
import populateoutwardcontroller from "./controller/Outward/PUT/populateOutwardController";
import outwardputcontroller from "./controller/Outward/PUT/outwardPutController";
import populatecmcontroller from "./controller/Consumption_and_manufacturing/Put/populateCmController";
import { signInPostController } from "./controller/SignIn/POST/signInpostcontroller";
import signUpPostController from "./controller/SignUp/POST/signuppostcontroller";
import cookieParser from "cookie-parser";
import authMiddleware from "./controller/authMiddleware";
import { signInGetController } from "./controller/SignIn/GET/signInGetController";
import logOutPostController from "./controller/LogOut/POST/LogOutPostController";
import usersController from "./controller/Users/GET";
import { populateUserController } from "./controller/Users/PUT/populateUserController";
import userPutController from "./controller/Users/PUT/userPutController";
import { userisActiveController } from "./controller/Users/PUT/userisActiveController";
import StocksController from "./controller/Stocks/Get/StocksController";
import SummaryController from "./controller/Summary/Get/SummaryController";
import itemsDropDownController from "./controller/Items/DropDown/itemsDropDownController";
import SummaryPostController from "./controller/Summary/Post/SummaryPostController";
import SummaryOpeningController from "./controller/Summary/Post/SummaryOpeningController";

const app: express.Application = express();
dbConnection();
// app.use(express.urlencoded({ extended: true }));
app.use(cors({ origin: ["http://localhost:5173"], credentials: true }));
app.use(express.json());
app.use(cookieParser("my-secret"));

// iske baad authmiddleware me req.user set karte waqt //@ts-ignore nahi likhna padega par maine fir bhi ts ignore waha likha hua hai
declare global {
    namespace Express {
      interface Request  {
        user?: string;
      }
    }
  }

// display data in table
app.get("/ItemsData", authMiddleware, itemGetController);
app.get("/PartyData", authMiddleware, partygetController);
app.get("/InwardData", authMiddleware, inwardController);
app.get("/OutwardData", authMiddleware, outwardController);
app.get("/cmData", authMiddleware, cmController);

// data by create forms
app.post("/addItemData", authMiddleware, itemPostController);
app.post("/addPartyData", authMiddleware, partypostController);
app.post("/inwardpostData", authMiddleware, inwardpostcontroller);
app.post("/outwardpostData", authMiddleware, outwardpostController);
app.post("/cmpostData", authMiddleware, cmpostController);

// populating data in update form
app.get("/ui/items/:id", authMiddleware, populateItemController);
app.get("/ui/party/:id", authMiddleware, populatePartyController);
app.get("/ui/inward/:id", authMiddleware, populateinwardcontroller);
app.get("/ui/outward/:id", authMiddleware, populateoutwardcontroller);
app.get("/ui/cm/:id", authMiddleware, populatecmcontroller);

// updating data in db
app.put("/update/items/:id", authMiddleware, itemputcontroller);
app.put("/update/party/:id", authMiddleware, partyputcontroller);
app.put("/update/inward/:id", authMiddleware, inwardputcontroller);
app.put("/update/outward/:id", authMiddleware, outwardputcontroller);

// SignIn
app.post("/signIn", signInPostController);
app.get("/getUserData", signInGetController);

// SignUp
app.post("/signUp", signUpPostController);

// Log Out
app.post("/logOut", logOutPostController);

// Users
app.get("/users", authMiddleware, usersController);
app.get("/user/:id", authMiddleware, populateUserController);
app.put("/update/user/:id", authMiddleware, userPutController);
app.put("/update/isActive/:id", authMiddleware, userisActiveController);

// Stocks
app.get("/stocks", authMiddleware, StocksController);

// Summary
app.get("/summary", authMiddleware, SummaryController);
app.post("/summary", authMiddleware, SummaryPostController) // applied filters aggregation
app.post("/summaryOpening", authMiddleware, SummaryOpeningController)

// Dropdown Item
app.get("/itemsDropDown/:id", authMiddleware, itemsDropDownController)

app.listen(3001, () => console.log("server running on port 3001"));