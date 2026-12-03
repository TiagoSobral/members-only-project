import { hashPassword } from '../authentication/crypt.js';
import { addMember, addMessage, addUser } from '../db/queries.js';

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
	const message = req.body.newMessage;
	await addMessage(userId, message);
	res.redirect('/');
}

export { newUser, changeMemberStatus, newMessage };
