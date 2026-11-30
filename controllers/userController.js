import { hashPassword } from '../authentication/crypt.js';
import { addUser } from '../db/queries.js';

async function newUser(req, res) {
	const { firstName, lastName, username, password } = req.body;
	const hashedPassword = await hashPassword(password);
	await addUser(firstName, lastName, username, false, hashedPassword);
	res.redirect('/');
}

export { newUser };
