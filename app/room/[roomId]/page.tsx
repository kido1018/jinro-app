// app/room/[roomId]/page.tsx
"use client";
import { useEffect } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import { doc, updateDoc, getDoc } from 'firebase/firestore';
import { db } from '@/lib/firebase';

export default function RoomPage({ params }: { params: { roomId: string } }) {
  const searchParams = useSearchParams();
  const router = useRouter();
  const name = searchParams.get('name') || '';
  const roomId = params.roomId;

  useEffect(() => {
    const joinRoom = async () => {
      const roomRef = doc(db, 'rooms', roomId);
      const roomSnap = await getDoc(roomRef);
      if (!roomSnap.exists()) return;
      const data = roomSnap.data();
      if (data.players.find((p: any) => p.name === name)) return;
      await updateDoc(roomRef, {
        players: [...data.players, { id: roomId + name, name, role: null }]
      });
    };
    if (name) joinRoom();
  }, [roomId, name]);

  return (
    <div className="p-4">
      <h1 className="text-xl">ルームID: {roomId}</h1>
      <button onClick={() => router.push(`/assign/${roomId}`)} className="mt-4 bg-red-500 text-white px-4 py-2 rounded">役職を配布</button>
    </div>
  );
}