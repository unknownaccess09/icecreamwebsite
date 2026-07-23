const { body, validationResult } = require('express-validator');

const ALLOWED_FLAVORS = [
  'Vanilla',
  'Chocolate',
  'Strawberry',
  'Mango',
  'Butterscotch',
  'Other',
];

const feedbackValidationRules = [
  body('name')
    .optional()
    .trim()
    .escape()
    .isLength({ max: 100 })
    .withMessage('Name must be 100 characters or fewer'),

  body('contact')
    .optional()
    .trim()
    .escape()
    .isLength({ max: 100 })
    .withMessage('Contact must be 100 characters or fewer'),

  body('rating')
    .notEmpty()
    .withMessage('Rating is required')
    .isInt({ min: 1, max: 5 })
    .withMessage('Rating must be an integer between 1 and 5'),

  body('flavor')
    .notEmpty()
    .withMessage('Flavor is required')
    .trim()
    .isIn(ALLOWED_FLAVORS)
    .withMessage(`Flavor must be one of: ${ALLOWED_FLAVORS.join(', ')}`),

  body('comment')
    .notEmpty()
    .withMessage('Comment is required')
    .trim()
    .isLength({ min: 5, max: 500 })
    .withMessage('Comment must be between 5 and 500 characters'),
];

/**
 * Middleware that checks validation results and returns 400 with errors if any.
 */
const handleValidationErrors = (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({
      success: false,
      errors: errors.array().map((e) => ({
        field: e.path,
        message: e.msg,
      })),
    });
  }
  next();
};

module.exports = {
  feedbackValidationRules,
  handleValidationErrors,
  ALLOWED_FLAVORS,
};
