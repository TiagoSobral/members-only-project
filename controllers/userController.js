import { hashPassword } from '../authentication/crypt.js';
import { addUser } from '../db/queries.js';

async function newUser(req, res) {
	const { firstName, lastName, signupUsername, signupPassword } = req.body;
	const hashedPassword = await hashPassword(signupPassword);
	await addUser(firstName, lastName, signupUsername, false, hashedPassword);
	res.redirect('/');
}

export { newUser };
