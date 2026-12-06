import { pool } from './pool.js';

async function addUser(
	firstName,
	lastName,
	userName,
	member_status,
	admin,
	password,
) {
	await pool.query(
		`INSERT INTO users(firstName, lastName, username, member_status, admin, user_password) VALUES($1, $2, $3, $4, $5, $6)`,
		[firstName, lastName, userName, member_status, admin, password],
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

async function getAllMessages() {
	const { rows } = await pool.query(
		`SELECT messages.id, users.firstname, users.lastname, messages.message_text as text, messages.message_date as date 
			FROM messages 
			LEFT JOIN users on users.id = messages.user_id; `,
	);
	return rows;
}

async function setUserAsAdmin(id, value) {
	await pool.query(`UPDATE users SET admin = $1 WHERE id = $2`, [value, id]);
}

async function deleteMessage(id) {
	await pool.query(`DELETE FROM messages WHERE id = $1`, [id]);
}

export {
	addUser,
	addMember,
	addMessage,
	getAllMessages,
	setUserAsAdmin,
	deleteMessage,
};
