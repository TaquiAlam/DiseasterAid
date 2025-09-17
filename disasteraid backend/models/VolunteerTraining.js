import mongoose from "mongoose";

const volunteerTrainingSchema = new mongoose.Schema({
  name: String,
  email: String,
  phone: String,
  location: String,
  bookedSlot: {
    date: String,
    time: String,
    place: String,
  },
});

export default mongoose.model("VolunteerTraining", volunteerTrainingSchema);
