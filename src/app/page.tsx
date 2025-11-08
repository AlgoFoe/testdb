"use client"
import { SignedIn, SignedOut, SignInButton, UserButton } from "@clerk/nextjs";

import { Button } from "@/components/ui/button"
import { toast } from "sonner"

export default function Home() {
  
  const handleClick = () => {
    toast("Success!", {
      description: (
        <span style={{ color: "black" }}>
          You&apos;ve installed shadcn/ui with HackPack 🚀
        </span>
      ),
    })
  }
  
  return (
                        <>
                        <div className="absolute top-4 right-6 z-50">
                            <SignedIn>
                            <UserButton />
                            </SignedIn>
                            <SignedOut>
                            <SignInButton>
                                <button className="px-4 py-2 bg-indigo-700 hover:bg-indigo-800 text-white rounded-lg shadow-md">
                                Sign In
                                </button>
                            </SignInButton>
                            </SignedOut>
                        </div>
    <main className="flex min-h-screen flex-col items-center justify-center p-24 bg-gradient-to-b from-slate-900 to-slate-800">
      <div className="z-10 max-w-5xl w-full items-center justify-center text-center">
        <h1 className="text-5xl font-bold mb-6 text-white">
          Welcome to <span className="text-blue-400">HackPack</span>
        </h1>
        
        <p className="text-lg mb-8 text-slate-300">
          Build Fast, Ship Faster!🚀
          <br />
          This project is set up with Next.js and shadcn/ui.
        </p>
        
        <Button 
          onClick={handleClick}
          className="bg-blue-500 hover:bg-blue-600"
        >
          Click me for a toast notification
        </Button>
        
        <p className="mt-12 text-sm text-slate-400">
          Edit <code className="font-mono bg-slate-700 p-1 rounded">src/app/page.tsx</code> to get started
        </p>
      </div>
    </main>
    </>
  )
}