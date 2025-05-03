// app/room/[roomId]/role/page.tsx
"use client";
import { useSearchParams } from 'next/navigation';
import { useEffect, useState } from 'react';
import { doc, getDoc } from 'firebase/firestore';
import { db } from '@/lib/firebase';

export default function RolePage({ params }: { params: { roomId: string } }) {
  const { roomId } = params;
  const searchParams = useSearchParams();
  const name = searchParams.get('name') || '';
  const [role, setRole] = useState('');

  useEffect(() => {
    const fetch = async () => {
      const roomRef = doc(db, 'rooms', roomId);
      const snap = await getDoc(roomRef);
      const data = snap.data();
      const player = data.players.find((p: any) => p.name === name);
      setRole(player?.role || '');
    };
    fetch();
  }, [roomId, name]);

  return (
    <div className="p-4">
      <h1 className="text-xl">あなたの役職</h1>
      <p className="mt-2 text-2xl font-bold">{role}</p>
    </div>
  );
}
