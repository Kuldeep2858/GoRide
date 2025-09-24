import express from "express";
import { authMiddleware } from "../middlewares/auth.js";
import {publishRide, findRide, getRides, myRides, deleteRide, editRide, cancelBooking, bookRide, myBookings, logout} from "../controller/ridesHandler.js";

const router = express.Router();
router.post("/publish", authMiddleware, publishRide);
router.post("/find",authMiddleware, findRide);
router.get("/all",getRides);
router.get("/myRides",authMiddleware,myRides);
router.delete("/delete/:rideId", authMiddleware,deleteRide);
router.put("/edit/:rideId", authMiddleware,editRide);
router.post("/book/:rideId", authMiddleware,bookRide);
router.get("/myBookings",authMiddleware,myBookings);
router.delete("/cancel/:bookingId",authMiddleware,cancelBooking);
router.post("/logout",authMiddleware,logout);
export default router;