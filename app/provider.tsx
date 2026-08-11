"use client"

import React, { useEffect } from 'react'
import { useUser } from '@clerk/nextjs';
import { api } from '@/convex/_generated/api';
import { useMutation } from 'convex/react';
const provider = ({ children }: { children: React.ReactNode }) => {
    const user = useUser();
    const createUser = useMutation(api.user.CreateNewUser);

    useEffect(() => {
        user && CreateAndGetUser()
    }, [user])
    const CreateAndGetUser = async () => {
        if (user) {
            const result = await createUser({
                name: user?.user?.fullName ?? '',
                email: user?.user?.primaryEmailAddress?.emailAddress ?? ''
            })
            console.log(result)
        }
    }
    return (

        <div>{children}</div>
    )
}

export default provider