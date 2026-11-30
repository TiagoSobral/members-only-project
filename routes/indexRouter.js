import { Router } from 'express';
import {
	validation,
	validationLoginFields,
	validationSignupFields,
} from '../controllers/validationController.js';
import { signUp } from '../controllers/signupControllers.js';
import { newUser } from '../controllers/userController.js';
import passport from 'passport';
import '../authentication/passport.js';
import { logout } from '../authentication/passport.js';

const indexRouter = Router();
const pAuthentication = passport.authenticate('local', {
	successRedirect: '/',
	failureRedirect: '/error',
	failureMessage: true,
});

indexRouter.get('/', (req, res) => {
	res.render('index', { user: req.user });
});
indexRouter.get('/login', (req, res) => {
	res.render('login');
});
indexRouter.post('/login', [
	validationLoginFields,
	validation,
	pAuthentication,
]);
indexRouter.get('/sign-up', signUp);
indexRouter.post('/sign-up', [validationSignupFields, validation, newUser]);
indexRouter.get('/logout', logout);

export { indexRouter };
