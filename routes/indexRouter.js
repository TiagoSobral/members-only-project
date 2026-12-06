import { Router } from 'express';
import {
	authenticationPa,
	validation,
	validationLoginFields,
	validationSignupFields,
	messageValidationField,
	adminValidation,
} from '../controllers/validationController.js';
import { signUp } from '../controllers/signupControllers.js';
import {
	addAdminStatus,
	changeMemberStatus,
	eraseMessage,
	getHomePageInfo,
	newMessage,
	newUser,
} from '../controllers/userController.js';
import '../authentication/passport.js';
import { logout } from '../authentication/passport.js';

const indexRouter = Router();

indexRouter.get('/', getHomePageInfo);

indexRouter.get('/login', (req, res) => {
	res.render('login');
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

indexRouter.post('/admin', [adminValidation, validation, addAdminStatus]);
indexRouter.post('/adminoff', addAdminStatus);

indexRouter.post('/delete/:id', eraseMessage);

indexRouter.get('/logout', logout);

export { indexRouter };
