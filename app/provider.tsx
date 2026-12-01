"use client"

import React, { useEffect } from 'react'
import { useUser } from '@clerk/nextjs';
import { api } from '@/convex/_generated/api';
import { useMutation } from 'convex/react';
const Provider = ({ children }: { children: React.ReactNode }) => {
    const user = useUser();
    const createUser = useMutation(api.user.CreateNewUser);

    const CreateAndGetUser = async () => {
        if (user) {
            const result = await createUser({
                name: user?.user?.fullName ?? '',
                email: user?.user?.primaryEmailAddress?.emailAddress ?? ''
            })
            console.log(result)
        }
    }
    useEffect(() => {
        user && CreateAndGetUser()
    }, [user])
    return (

        <div>{children}</div>
    )
}

export default Provider
