import mongoose from "mongoose";

const bookingSchema = new mongoose.Schema({
   rideId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Rides", 
    required: true
  },
  customer: String, 
  seats: Number,
  date: {type: Date}
})

export default mongoose.model("Booking", bookingSchema);