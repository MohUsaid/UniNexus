import { redirect } from 'next/navigation';

export default function Home() {
  // In a real app, check server session here
  redirect('/login');
}