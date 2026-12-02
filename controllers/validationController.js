import { body, validationResult } from 'express-validator';

const validationLoginFields = [
	body('username').trim().notEmpty().withMessage('username is empty'),
	body('password').trim().notEmpty().withMessage('password is empty'),
];

const validationSignupFields = [
	body('firstName').trim().notEmpty().withMessage('name required'),
	body('lastName').trim().notEmpty().withMessage('Username required'),
	body('signupUsername')
		.trim()
		.notEmpty()
		.withMessage('username is empty')
		.isEmail()
		.withMessage('username must an email'),
	body('signupPassword')
		.trim()
		.notEmpty()
		.withMessage('password is empty')
		.isStrongPassword({
			minLength: 8,
			minLowercase: 2,
			minUppercase: 2,
			minNumbers: 2,
			returnScore: true,
		}),
	body('confirmPassword').custom((value, { req }) => {
		return value === req.body.signupPassword;
	}),
];

const memberPasswordField = [
	body('memberPassword')
		.trim()
		.notEmpty()
		.withMessage('field is empty')
		.custom((value) => {
			return value === process.env.MEMBER_PASSWORD;
		})
		.withMessage('wrong password'),
];

function validation(req, res, next) {
	let route = req.route.path;
	const errors = validationResult(req);
	if (!errors.isEmpty()) {
		return res.status(400).render(`${route}`, {
			errors: errors.array(),
		});
	}
	next();
}

export {
	validationLoginFields,
	validationSignupFields,
	memberPasswordField,
	validation,
};

/* 
problem trying to make validation reusable
probably have to create two error handling middlewares so i can render the specific pages i need 
*/
