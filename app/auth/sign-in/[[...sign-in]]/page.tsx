import { SignIn } from '@clerk/nextjs'

export default function Page() {
  return <div className='flex  items-center justify-center h-screen w-100vw' ><SignIn />
  </div>
}