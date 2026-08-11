"use client";

import { useAuth, SignInButton, SignUpButton, UserButton } from "@clerk/nextjs";
import { Button } from "@/components/ui/button";

export default function Home() {
  const { isSignedIn, isLoaded } = useAuth();

  if (!isLoaded) {
    return <div className="p-8">Loading...</div>;
  }

  return (
    <div className="p-8 flex flex-col items-start gap-4">
      <h1 className="text-2xl font-bold">Agent Builder Home</h1>

      {!isSignedIn ? (
        <div className="flex gap-4">
          <SignInButton mode="modal">
            <Button>Sign In</Button>
          </SignInButton>
          <SignUpButton mode="modal">
            <Button variant="outline">Sign Up</Button>
          </SignUpButton>
        </div>
      ) : (
        <div className="flex items-center gap-4">
          <p className="text-green-600 font-semibold">✓ Logged In Successfully</p>
          <UserButton showName />
        </div>
      )}
    </div>
  );
}
