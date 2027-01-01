import HttpError from "./HttpError.js";

const validate = (schema) =>
  async function (req, res, next) {
    try {
      const result = schema.safeParse(req.body);

      if (!result.success) {
        console.log("validate error: - validate.js:9", result.error.issues[0]);

        return next(new HttpError(result.error.issues[0].message, 400));
      }

      req.body = result.data;

      next();
    } catch (error) {
      next(error);
    }
  };

export default validate;
