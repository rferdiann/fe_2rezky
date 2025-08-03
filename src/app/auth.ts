import NextAuth from "next-auth"
import Credentials from "next-auth/providers/credentials"
import prisma from "../../prisma/prisma.js"
// Your own logic for dealing with plaintext password strings; be careful!

function toFormData(obj: { [key: string]: string }) {
  const formBody: string[] = [];
  for (const property in obj) {
    const encodedKey = encodeURIComponent(property);
    const encodedValue = encodeURIComponent(obj[property] ?? '');
    formBody.push(`${encodedKey}=${encodedValue}`);
  }
  return formBody.join("&");
}

export const { handlers, signIn, signOut, auth } = NextAuth({
    secret: process.env.NEXTAUTH_SECRET,
  providers: [
    Credentials({
      // You can specify which fields should be submitted, by adding keys to the `credentials` object.
      // e.g. domain, username, password, 2FA token, etc.
      id: "credentials",
      name: "Credentials",
      credentials: {
        email: {},
        password: {},
      },
      // authorize: async (credentials) => {
      //   console.log("credentials", credentials);
      //   let user = null
      //   const getUser = await prisma.user.findUnique({
      //       where: {
      //           email: credentials.email,
      //       },
      //   })

      //   // console.log("getUser", getUser);
      //   if (getUser) {
      //     // If user exists, check password
      //     const isValidPassword = getUser.password === credentials.password
      //     if (isValidPassword) {
      //       user = getUser
      //     }
      //   }
 
      //   if (!user) {
      //     // No user found, so this is their first attempt to login
      //     // Optionally, this is also the place you could do a user registration
      //     throw new Error("Invalid credentials.")
      //   }
 
      //   // return user object with their profile data
      //   return user
      // }
      async authorize(credentials, req) {
        // Include hidden values here
        const data = {
          email: String(credentials.email ?? ''),
          password: String(credentials.password ?? ''),
        };
        const formData = toFormData(data);
        try {
          const res = await fetch("https://api.escuelajs.co/api/v1/auth/login", {
            method: 'POST',
            body: formData,
            headers: { 
              "Content-Type": "application/x-www-form-urlencoded",
            }
          });
      
          const resData = await res.json();
          console.log('resData', resData);
          if (res.ok && resData) {
            return resData;
          } else {
            console.error('Authorization failed:', resData);
            return null;
          }
        } catch (error) {
          console.error('Authorization error:', error);
          return null;
        }
      },
    }),
  ],
  callbacks: {
    authorized: async ({ auth }) => {
      // Logged in users are authenticated, otherwise redirect to login page
      console.log("auth", auth);
      return !!auth;
    },
  }

})