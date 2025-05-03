// lib/firestore.ts
import { db } from './firebase'
import { collection, doc, setDoc, addDoc, serverTimestamp, updateDoc, arrayUnion } from 'firebase/firestore'

export async function createRoom(hostId: string) {
  const roomRef = doc(collection(db, 'rooms'))
  await setDoc(roomRef, {
    hostId,
    status: 'waiting',
    createdAt: serverTimestamp(),
    players: [],
  })
  return roomRef.id
}

export async function joinRoom(roomId: string, playerName: string) {
  const roomRef = doc(db, 'rooms', roomId)
  const playerId = Math.random().toString(36).substring(2, 10)
  await updateDoc(roomRef, {
    players: arrayUnion({
      id: playerId,
      name: playerName,
      role: null,
    })
  })
  return playerId
}
