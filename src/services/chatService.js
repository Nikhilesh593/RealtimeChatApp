import { getCollections } from "../database/dbClient.js";
import { v4 as uuidv4 } from "uuid";

export const generateToken = async () => {
	const { tokens } = getCollections();
	const generatedToken = uuidv4().split("-")[0];
	await tokens.insertOne({ token: generatedToken, created_at: new Date() });
	return generatedToken;
};

export const saveMessage = async (token, username, content) => {
	const { messages } = getCollections();
	const now = new Date();
	await messages.insertOne({ token, username, content, date: now });
};

export const getMessages = async (token) => {
	const { messages } = getCollections();
	const docs = await messages
		.find({ token })
		.sort({ date: 1 })
		.project({ _id: 0, username: 1, content: 1, date: 1 })
		.toArray();
	return docs;
};

export const deleteTokenAndMessages = async (token) => {
	const { messages, tokens } = getCollections();
	await tokens.deleteOne({ token });
	await messages.deleteMany({ token });
};
