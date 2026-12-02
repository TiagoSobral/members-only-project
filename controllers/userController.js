import { comparePassword, hashPassword } from '../authentication/crypt.js';
import { addMember, addUser } from '../db/queries.js';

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

export { newUser, changeMemberStatus };
