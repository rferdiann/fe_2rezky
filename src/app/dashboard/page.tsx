'use client'
import { signOut, useSession } from "next-auth/react";
import { useEffect, useState } from "react";

export default function PageDashboard() {
    const { data: session } = useSession();
    const [data, setData] = useState<{id : number, product_name : string, product_brand : string, owner_name : string}[]>([]);
    console.log("session", session);
    useEffect(()=>{
        try {
            const fetchData = async () => {
                const response = await fetch('/api/dashboard');
                if (!response.ok) {
                    throw new Error('Network response was not ok');
                }
                const res = await response.json();
                setData(res);
                console.log("Data fetched from dashboard API:", data);
            }

            console.log("Fetching data from dashboard API...");
            fetchData();
        } catch (error) {
            console.error("Error Patch", error);
            
        }
    },[])
  return (
    <div>
        <div className="flex flex-tems-center w-full">
            <h1> Produk</h1>
            <button className="rounded w-64 bg-red-400" onClick={() =>
                    signOut({ redirectTo: "/", redirect: true })
                    }>Logout</button>
        </div>
        <div>
        
            <table className="w-full">
                <thead>
                    <tr>
                        <th className="border p-2">ID</th>
                        <th className="border p-2">Produk Name</th>
                        <th className="border p-2">Produk Brand</th>
                        <th className="border p-2">Owner Name</th>
                        {/* <th className="border p-2">Password</th> */}
                    </tr>
                </thead>
                <tbody>
                    {data.map(x => (
                        <tr key={x.id}>
                            <td className="border p-2">{x.id}</td>
                            <td className="border p-2">{x.product_name}</td>
                            <td className="border p-2">{x.product_brand}</td>
                            <td className="border p-2">{x.owner_name}</td>
                        </tr>
                        
                    )
                       
                    )}
                </tbody>
            </table>
        </div>
    </div>
    
    
  );
}