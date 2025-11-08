import { SignIn } from '@clerk/nextjs'

export default function Page() {
  return (

    <div className="hero min-h-screen bg-slate-800  flex justify-center">

      <div className="p-8 bg-slate-600 rounded-xl shadow-lg w-full max-w-md">
        <h1 className="text-2xl font-bold text-white mb-6 text-center">Sign In</h1>
        <SignIn />
      </div>
    </div>
  )
}