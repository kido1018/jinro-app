// app/page.tsx
"use client";
import { useRouter } from 'next/navigation';
import { useState } from 'react';

export default function HomePage() {
  const router = useRouter();
  const [name, setName] = useState('');
  const [roomId, setRoomId] = useState('');

  return (
    <div className="p-4">
      <h1 className="text-2xl font-bold mb-4">人狼ゲーム</h1>
      <input value={name} onChange={e => setName(e.target.value)} placeholder="名前" className="border p-2 rounded mb-2 w-full" />
      <input value={roomId} onChange={e => setRoomId(e.target.value)} placeholder="ルームID" className="border p-2 rounded mb-2 w-full" />
      <button onClick={() => router.push(`/room/${roomId}?name=${name}`)} className="bg-blue-500 text-white px-4 py-2 rounded">参加する</button>
      <button onClick={() => router.push(`/host?name=${name}`)} className="bg-green-500 text-white px-4 py-2 rounded ml-2">ホストとして開始</button>
    </div>
  );
}
