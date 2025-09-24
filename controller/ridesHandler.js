import crypto from "crypto";
import mongoose from "mongoose"
import Rides from "../models/Rides.js"
import Booking from "../models/Booking.js"
  


export const publishRide = async (req, res) => {
   try {
    const { from, to, date, seats, price} = req.body;
    if (!from || !to || !date || !seats || !price) {
      return res.status(400).json({ message: "All fields are required" });
    }

  
    const ride = new Rides({
      owner: req.user.email,
      from,
      to,
      date,
      seats,
      price,
    });
    // credentials: "include"   // ✅ cookie bhejne ke liye

    
    await ride.save();
    // await writeJSONFile(ridesFile, rides);

    res.json({ message: "Ride published", ride });
  } catch (err) {
    res.status(500).json({ message: "Server Error", error: err.message });
  }
};

export const findRide = async (req, res) => {
  try {
     const { from, to, date } = req.body;
    const u=req.user.email;
    const results = await Rides.find({
      from: from,
      to: to,
      date: date,
      owner:{$ne:u},
    },
    
  ).sort({ date: 1 })

    res.json(results);
  } catch (err) {
    res.status(500).json({ message: "Server Error", error: err.message });
  }
};

export const getRides = async (req,res)=>{
  try {
    const rides = await Rides.find().sort({ price: 1 });;
     res.json(rides);
  } catch (err) {
    res.status(500).json({ message: "Server Error", error: err.message });
  }
}


export const myRides = async(req,res)=>{
   try {
    const rides = await Rides.find({ owner: req.user.email });
      credentials: "include"   // ✅ cookie bhejne ke liye

    res.json(rides);
  } catch (err) {
    res.status(500).json({ message: "Server Error", error: err.message });
  }

}




// ✅ Delete Ride
export const deleteRide = async (req, res) => {
  try {
    const { rideId } = req.params;

    const ride = await Rides.findById(rideId);
    if (!ride) return res.status(404).json({ message: "Ride not found" });

    // ✅ Sirf ride owner hi delete kar sake
    if (ride.owner !== req.user.email) {
      return res.status(403).json({ message: "Not authorized to delete this ride" });
    }

    await ride.deleteOne();
    res.json({ message: "Ride deleted successfully" });
  } catch (err) {
    res.status(500).json({ message: "Server Error", error: err.message });
  }
};

// ✅ Edit Ride
export const editRide = async (req, res) => {
  try {
    const { rideId } = req.params;
    const { price, seats } = req.body;

    const ride = await Rides.findById(rideId);
    if (!ride) return res.status(404).json({ message: "Ride not found" });

    if (ride.owner !== req.user.email) {
      return res.status(403).json({ message: "Not authorized to edit this ride" });
    }

    if (price) ride.price = price;
    if (seats) ride.seats = seats;

    await ride.save();
    res.json({ message: "Ride updated successfully", ride });
  } catch (err) {
    res.status(500).json({ message: "Server Error", error: err.message });
  }
};





export const bookRide = async (req, res) => {
   try {
    const {seats}  = req.body;
    const {rideId}  = req.params;

    if (!seats) {
      return res.status(400).json({ message: "Please select number of seats" });
    }

    const ride = await Rides.findById(rideId);
      credentials: "include"   // ✅ cookie bhejne ke liye

    if (!ride) {
      return res.status(404).json({ message: "Ride not found" });
    }

    const rideOwner = ride.owner?.trim().toLowerCase();
const currentUser = req.user.email?.trim().toLowerCase();

if (rideOwner === currentUser) {
  return res.status(403).json({ message: "You cannot book your own ride" });
}

    const booking = new Booking({
      rideId: ride._id,
      customer: req.user.email,
      seats : Number(seats)
    });
 
    await booking.save();
    res.json({ message: "Booking confirmed", booking });
  } catch (err) {
    res.status(500).json({ message: "Server Error", error: err.message });
  }
};



export const myBookings = async (req, res) => {
   try {
    const bookings = await Booking.find({ customer: req.user.email })
    .populate("rideId") 
    res.json(bookings);
  } 
 
  catch (err) {
    res.status(500).json({ message: "Server Error", error: err.message });
  }
};



export const cancelBooking = async (req, res) => {
  try {
    const { bookingId } = req.params;
    const booking = await Booking.findById(bookingId);
        console.log(booking,"boooooooooooooooooooookinnnnnnnnnnnnnnnnnnggggggggg");

    if (!booking) {
      return res.status(404).json({ message: "Booking not found" });
    }
    console.log(req.user.email,"userrrrrrrrrrrrrrrrrrrrrrrrrrr");
    if (booking.customer !== req.user.email) {
      return res.status(403).json({ message: "Not authorized to cancel this booking" });
    }

    await booking.deleteOne();  // Booking remove karo

    res.json({ message: "Booking cancelled successfully" });
  } catch (err) {
    res.status(500).json({ message: "Server Error", error: err.message });
  }
};




export const logout = async (req, res) => {
  res.clearCookie("token", {
    httpOnly: true,
    secure: false,
    sameSite: "strict"
  });
  res.json({ message: "Logged out successfully" });
};

  