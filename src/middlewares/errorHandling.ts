import { ErrorRequestHandler } from "express";

const errorHandler: ErrorRequestHandler = (error, _req, res, _next) => {
  // eslint-disable-next-line no-console
  console.error(error);

  switch (error.name) {
    case "PrismaClientValidationError": {
      const matchArgument = error.message.match(/Argument `(\w+)`: (.+)/);

      const matchUknownArgument = error.message.match(
        /Unknown argument `(\w+)`. Did you mean `(\w+)`?/
      );

      const errorDetails: { meta: unknown; message: string }[] = [];

      let rootMessage =
        "Terjadi kesalahan saat memproses data (code: PRISMA_CLIENT_VALIDATION_ERROR).";

      if (matchArgument) {
        rootMessage = `Error: Argument '${matchArgument[1]}' is invalid, Message: ${matchArgument[2]}`;

        errorDetails.push({ meta: error, message: error.message });
      } else if (matchUknownArgument) {
        rootMessage = `Invalid argument '${matchUknownArgument[1]}' detected. Did you mean '${matchUknownArgument[2]}'?`;

        errorDetails.push({ meta: error, message: error.message });
      } else {
        errorDetails.push({ meta: error, message: error.message });
      }

      res.status(400).json({
        success: false,
        message: rootMessage,
        errors: errorDetails,
      });

      break;
    }
    case "NotFoundError":
      res
        .status(404)
        .json({ success: false, message: error.message, errors: null });
      break;
    case "ConflictError":
      res
        .status(409)
        .json({ success: false, message: error.message, errors: null });
      break;
    case "BadRequestError":
      res
        .status(400)
        .json({ success: false, message: error.message, errors: null });
      break;
    case "UnauthorizedError":
      res
        .status(401)
        .json({ success: false, message: error.message, errors: null });
      break;
    case "TokenExpiredError":
      res
        .status(401)
        .json({ success: false, message: error.message, errors: null });
      break;
    case "ForbiddenError":
      res
        .status(403)
        .json({ success: false, message: error.message, errors: null });
      break;
    case "ValidationError":
      res
        .status(400)
        .json({ success: false, message: error.message, errors: null });
      break;
    case "PaymentRequiredError":
      res
        .status(402)
        .json({ success: false, message: error.message, errors: null });
      break;
    case "SyntaxError":
      // Error parsing JSON
      res.status(400).json({
        success: false,
        message: "JSON yang dikirim tidak valid",
        errors: error.message,
      });
      break;

    case "EmptyRequestHashId":
      res.status(400).json({
        success: false,
        message: error.message,
        errors: null,
      });
      break;

    case "InvalidRequestHashId":
      res.status(400).json({
        success: false,
        message: error.message,
        errors: null,
      });
      break;
    case "RouteNotFound":
      res.status(404).json({
        success: false,
        message: error.message,
        errors: null,
      });
      break;

    default:
      res.status(500).json({
        success: false,
        message: "Terjadi kesalahan pada server",
        errors: error,
      });
  }
};

export default errorHandler;
