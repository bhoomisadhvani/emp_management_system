import empModel from "../model/emp_model.js";
import HttpError from "../middleware/HttpError.js";
import { success } from "zod";

const add = async (req, res, next) => {
  try {
    const { empName, empId, phoneNumber, salary, designation, isActive } =
      req.body;

    const newEmp = new empModel({
      empName,
      empId,
      phoneNumber,
      salary,
      designation,
      isActive,
    });

    if (!newEmp) {
      return next(new HttpError("failed to add employee", 404));
    }

    await newEmp.save();

    res.status(201).json({ success: true, message: "emp added", newEmp });
  } catch (error) {
    return next(new HttpError(error.message, 500));
  }
};

const empList = async (req, res, next) => {
  try {
    const empList = await empModel.find({});

    if (empList.length === 0) {
      return next(new HttpError("employee not found", 404));
    }
    res.status(201).json({
      success: true,
      message: "employee fetched successfully",
      empList,
    });
  } catch (error) {
    return next(new HttpError(error.message, 500));
  }
};

const getById = async (req, res, next) => {
  try {
    const id = req.params.id;
    const getEmp = await empModel.findById(id);

    if (!getEmp) {
      next(new HttpError("employee not found with this id", 404));
    }

    res.status(201).json({
      success: true,
      message: "employee found ",
      getEmp,
    });
  } catch (error) {
    return next(new HttpError(error.message, 500));
  }
};

const updateEmp = async (req, res, next) => {
  try {
    const id = req.params.id;

    const emp = await empModel.findById(id);

    if (!emp) {
      next(new HttpError("employee not found", 404));
    }

    const update = Object.keys(req.body);

    const allowUpdates = ["empName", "salary", "designation"];

    const isValidUpdate = update.every((u) => allowUpdates.includes(u));

    if (!isValidUpdate) {
      next(new HttpError("only allowed feild are allowed", 400));
    }

    update.forEach((u) => {
      emp[u] = req.body[u];
    });

    await emp.save();

    res.status(201).json({
      success: true,
      message: "employee update successfully ",
      emp,
    });
  } catch (error) {
    return next(new HttpError(error.message, 500));
  }
};

const deleteEmp = async (req, res, next) => {
  try {
    const id = req.params.id;

    const dlt = await empModel.findByIdAndDelete(id);

    if (!dlt) {
      return next(new HttpError("failed to delete employee", 404));
    }
    res.status(201).json({
      success: true,
      message: "employee deleted successfully ",
    });
  } catch (error) {
    return next(new HttpError(error.message, 500));
  }
};

export default { add, empList, getById, updateEmp , deleteEmp};
