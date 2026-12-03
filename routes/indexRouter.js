import { Router } from 'express';
import {
	authenticationPa,
	validation,
	validationLoginFields,
	validationSignupFields,
	messageValidationField,
} from '../controllers/validationController.js';
import { signUp } from '../controllers/signupControllers.js';
import {
	changeMemberStatus,
	newMessage,
	newUser,
} from '../controllers/userController.js';
import '../authentication/passport.js';
import { logout } from '../authentication/passport.js';

const indexRouter = Router();

indexRouter.get('/', (req, res) => {
	res.render('index', { user: req.user });
});

indexRouter.post('/login', [
	validationLoginFields,
	validation,
	authenticationPa,
]);

indexRouter.get('/sign-up', signUp);
indexRouter.post('/sign-up', [validationSignupFields, validation, newUser]);

indexRouter.post('/join', changeMemberStatus);

indexRouter.get('/new-message', (req, res) => {
	res.render('newmessage');
});
indexRouter.post('/new-message', [
	messageValidationField,
	validation,
	newMessage,
]);

indexRouter.get('/logout', logout);

export { indexRouter };
