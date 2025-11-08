import { SignUp } from '@clerk/nextjs'

export default function Page() {
    return (
        <div className="hero min-h-screen bg-slate-800  flex justify-center">
            <div className=" bg-slate-600 rounded-xl shadow-lg p-2 w-full max-w-md flex justify-center flex-wrap">
                <h1 className="text-2xl font-bold text-white text-center w-full">Sign Up</h1>
                <SignUp />
            </div>
        </div>
    )
}