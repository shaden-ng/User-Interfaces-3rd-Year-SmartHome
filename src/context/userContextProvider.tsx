import type {User} from "../model/user.ts";
import { UserContext } from "./userContext.ts";
import {type ReactNode, useState} from "react";


interface UserContextProviderProps {
    children: ReactNode
}

export default function UserContextProvider({children}: UserContextProviderProps) {
    const [user, setUser] = useState<User | null>(null)

    return (
        <UserContext.Provider value={
            {
                user: user,
                setUser: setUser
            }
        }>
            {children}
        </UserContext.Provider>
    )
}
