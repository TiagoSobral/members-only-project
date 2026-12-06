import { hashPassword } from '../authentication/crypt.js';
import {
	addMember,
	addMessage,
	addUser,
	deleteMessage,
	getAllMessages,
	setUserAsAdmin,
} from '../db/queries.js';

async function newUser(req, res) {
	const { firstName, lastName, signupUsername, signupPassword } = req.body;
	const hashedPassword = await hashPassword(signupPassword);
	await addUser(firstName, lastName, signupUsername, false, hashedPassword);
	res.redirect('/');
}

async function changeMemberStatus(req, res) {
	await addMember(req.user.id);
	res.redirect('/');
}

async function newMessage(req, res) {
	const userId = req.user.id;
	const message = req.body.newmessage;
	await addMessage(userId, message);
	res.redirect('/');
}

async function getHomePageInfo(req, res) {
	const messagesArray = await getAllMessages();
	if (req.user) {
		return res.render('index', { user: req.user, messages: messagesArray });
	}
	res.render('index', { messages: messagesArray });
}

async function addAdminStatus(req, res) {
	const id = req.user.id;
	const route = req.route.path;
	if (route === '/adminoff') {
		await setUserAsAdmin(id, false);
	} else {
		await setUserAsAdmin(id, true);
	}
	res.redirect('/');
}

async function eraseMessage(req, res) {
	const id = req.params.id;
	await deleteMessage(id);
	res.redirect('/');
}

export {
	newUser,
	changeMemberStatus,
	newMessage,
	getHomePageInfo,
	addAdminStatus,
	eraseMessage,
};
