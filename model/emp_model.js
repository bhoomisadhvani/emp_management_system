import mongoose from "mongoose";

const empSchema = mongoose.Schema({
  empName: {
    type: String,
    require: true,
    trim: true,
  },
  empId: {
    type: String,
    require: true,
    unique: true,
  },
  phoneNumber: {
    type: String,
   
  },
  salary: {
    type: Number,
  },
  designation: {
    type: String,
    enum: ["HR", "manager", "emp"],
    default: "emp",
  },
  isActive: {
    type: String,
    default: true,
  },
});

const empModel = mongoose.model("emp", empSchema);

export default empModel;
