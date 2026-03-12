import {
  collection, doc, addDoc, getDocs, getDoc,
  updateDoc, deleteDoc, query, where,
  orderBy, serverTimestamp
} from "firebase/firestore";
import { db } from "./firebase";
import { v4 as uuidv4 } from "uuid";

// Save or update user profile
export async function saveUserProfile(user) {
  const userRef = doc(db, "users", user.uid);
  const snap = await getDoc(userRef);
  if (!snap.exists()) {
    await updateDoc(userRef, {
      uid: user.uid,
      name: user.displayName,
      email: user.email,
      photo: user.photoURL,
      createdAt: serverTimestamp()
    }).catch(() => {
      // doc doesn't exist yet - use setDoc via addDoc trick
      return addDoc(collection(db, "users"), {
        uid: user.uid,
        name: user.displayName,
        email: user.email,
        photo: user.photoURL,
        createdAt: serverTimestamp()
      });
    });
  }
}

// Create a new chat session
export async function createChat(userId, firstMessage) {
  const chatRef = await addDoc(collection(db, "chats"), {
    chat_id: uuidv4(),
    user_id: userId,
    title: firstMessage.slice(0, 50) + (firstMessage.length > 50 ? "..." : ""),
    messages: [],
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp()
  });
  return chatRef.id;
}

// Get all chats for a user
export async function getUserChats(userId) {
  const q = query(
    collection(db, "chats"),
    where("user_id", "==", userId),
    orderBy("updatedAt", "desc")
  );
  const snap = await getDocs(q);
  return snap.docs.map(d => ({ id: d.id, ...d.data() }));
}

// Get single chat
export async function getChat(chatId) {
  const snap = await getDoc(doc(db, "chats", chatId));
  if (!snap.exists()) return null;
  return { id: snap.id, ...snap.data() };
}

// Update chat messages
export async function updateChatMessages(chatId, messages) {
  await updateDoc(doc(db, "chats", chatId), {
    messages,
    updatedAt: serverTimestamp()
  });
}

// Update chat title
export async function updateChatTitle(chatId, title) {
  await updateDoc(doc(db, "chats", chatId), { title });
}

// Delete a chat
export async function deleteChat(chatId) {
  await deleteDoc(doc(db, "chats", chatId));
}
