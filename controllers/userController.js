import { hashPassword } from '../authentication/crypt.js';
import { addUser } from '../db/queries.js';

async function newUser(req, res) {
	const { firstName, lastName, username, signupPassword } = req.body;
	const hashedPassword = await hashPassword(signupPassword);
	await addUser(firstName, lastName, username, false, hashedPassword);
	res.redirect('/');
}

export { newUser };
