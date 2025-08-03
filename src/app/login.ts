'use server'
import {signIn} from "./auth";

export const authenticate = async (email:string, password:string) => {
    return signIn("credentials", { email, password, redirect: false });
    }

    