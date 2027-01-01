import express from "express";
import empController from "../controller/emp.controller.js";
import validate from "../middleware/validate.js";
import userSchema from "../validation/registerSchema.js";

const router = express.Router();

router.post("/add", validate(userSchema.addSchema), empController.add);
router.get("/emplist", empController.empList);
router.get("/:id", empController.getById);
router.patch(
  "/:id",
  validate(userSchema.updateSchema),
  empController.updateEmp,
);
router.delete("/:id", empController.deleteEmp);

export default router;
