import { pool } from './pool.js';

async function addUser(firstName, lastName, userName, member_status, password) {
	await pool.query(
		`INSERT INTO users(firstName, lastName, username, member_status, user_password) VALUES($1, $2, $3, $4, $5)`,
		[firstName, lastName, userName, member_status, password],
	);
}

async function addMember(id) {
	await pool.query(`UPDATE users SET member_status = $1 WHERE id = $2`, [
		true,
		id,
	]);
}

async function addMessage(userId, message) {
	await pool.query(
		`INSERT INTO messages(user_id, message_text) VALUES($1, $2) `,
		[userId, message],
	);
}

export { addUser, addMember, addMessage };
