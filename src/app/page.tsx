
"use client"
import { useRouter } from "next/navigation";
import { authenticate } from "./login"


export default function Home() {

  const router = useRouter();
  
  const credentialsAction = async (formData: FormData) => 
  {
    

    try {
      const email = formData.get("email") as string
      const password = formData.get("password") as string
      const auth = await authenticate(email, password)
      if (auth?.error) throw new Error(auth.error);
      router.push("/dashboard");
      //  console.log("auth", auth);
    } catch (error) {
      console.log("Authentication failed:", error);
    }
   
  }  
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-100">
      <form className="w-124 grid gap-4" action={credentialsAction}>
        <h2 className="text-blue-950 text-center">LOGIN APP</h2>
        <input name="email" type="email" className="border-2 border-gray-300 p-2 rounded-md text-black" placeholder="email" />
        <input name="password" type="password" className="border-2 border-gray-300 p-2 rounded-md text-black" placeholder="password" />
        <button className="bg-blue-500 text-white p-2 rounded-md hover:bg-blue-600">Login</button>
      </form>
    </div>
    
  );
}
