// app/assign/[roomId]/page.tsx
"use client";
import { assignRoles } from '@/utils/roleAssignment';
import { db } from '@/lib/firebase';
import { useRouter } from 'next/navigation';
import { collection, doc, getDoc, updateDoc } from 'firebase/firestore';
import { useEffect } from 'react';

export default function AssignPage({ params }: { params: { roomId: string } }) {
  const router = useRouter();
  const roomId = params.roomId;

  useEffect(() => {
    const run = async () => {
      const roomRef = doc(db, 'rooms', roomId);
      const roomSnap = await getDoc(roomRef);
      if (!roomSnap.exists()) return;
      const data = roomSnap.data();
      const assigned = assignRoles(data.players);
      await updateDoc(roomRef, { players: assigned, status: 'assigned' });
      router.push(`/room/${roomId}/role?name=${assigned[0].name}`);
    };
    run();
  }, [roomId]);

  return <div className="p-4">役職を配布中...</div>;
}