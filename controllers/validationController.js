import { body, validationResult } from 'express-validator';
import passport from 'passport';

/* ---- VALIDATION CHAIN ---- */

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

const messageValidationField = [
	body('newmessage')
		.trim()
		.notEmpty()
		.withMessage('message box is empty')
		.isLength({ min: 4, max: 200 })
		.withMessage('message has to be between 4 and 200 characters'),
];

const adminValidation = [
	body('admin-password')
		.trim()
		.notEmpty()
		.withMessage('field is empty')
		.custom((value) => {
			return value === process.env.ADMIN_PASSWORD;
		})
		.withMessage('try again'),
];

/* ----VALIDATION STRATEGY FUNCTION---- */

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

/* --PASSPORT AUTHENTICATION FUNCTION-- */

/* 
-> the following function came to be due to needing to use verify messages
to populate view. 
-> passport.authenticate has a callback option that accesses the messages sent by done() 
-> for this callback to work req.login has to be called since we are manually checking the login validation
*/
function authenticationPa(req, res, next) {
	passport.authenticate(
		'local',
		{
			successRedirect: '/',
			failureMessage: true,
		},
		(err, user, info) => {
			if (!user) return res.render('login', { errors: [{ msg: info.msg }] });
			if (err) return next(err);

			return req.login(user, () => {
				// res.redirect has to be called otherwise cannot post will be thrown
				res.redirect('/');
			});
		},
	)(req, res, next);
}

export {
	validationLoginFields,
	validationSignupFields,
	memberPasswordField,
	validation,
	authenticationPa,
	messageValidationField,
	adminValidation,
};
