"use client"
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { signIn } from "next-auth/react";
import Image from "next/image";

export default function Home() {

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement> | any) => {
    e.preventDefault()
    signIn('google')
  }
  return (
    <div className="flex min-h-screen items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <form action="">
         <Button onClick={handleSubmit} variant="outline">SIGN IN WITH GOOGLE</Button>
        <p>OR</p>
        <div><Input type="name" placeholder="Name" /></div>
        <div><Input type="email" placeholder="Email" /></div>
      </form>
    </div>
  );
}
