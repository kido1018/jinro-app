// app/host/page.tsx
"use client";
import { useSearchParams, useRouter } from 'next/navigation';
import { useEffect } from 'react';
import { doc, setDoc } from 'firebase/firestore';
import { db } from '@/lib/firebase';

export default function HostPage() {
  const params = useSearchParams();
  const router = useRouter();
  const name = params.get('name') || '';

  useEffect(() => {
    const createRoom = async () => {
      const roomId = Math.random().toString(36).substring(2, 8);
      await setDoc(doc(db, 'rooms', roomId), {
        status: 'waiting',
        players: [{ id: roomId + name, name, role: null }],
        hostId: roomId + name
      });
      router.push(`/room/${roomId}?name=${name}`);
    };
    if (name) createRoom();
  }, [name, router]);

  return <div className="p-4">ルーム作成中...</div>;
}