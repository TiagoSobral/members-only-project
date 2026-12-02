import bcrypt from 'bcrypt';

const saltRound = 10;

async function hashPassword(password) {
	const salt = await bcrypt.genSalt(saltRound);
	const hash = await bcrypt.hash(password, salt);
	return hash;
}

async function comparePassword(tryPassword, userPassword) {
	const match = await bcrypt.compare(tryPassword, userPassword);
	return match;
}

export { hashPassword, comparePassword };
