'use client'

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import Image from "next/image"
import { useRouter } from "next/navigation"

export default function ProfilePage() {
  const router = useRouter();
  
  return (
    <div className="container mx-auto p-4 md:p-8">
       <div className="mb-8">
        <h1 className="text-3xl font-bold font-headline text-primary">
          My Profile
        </h1>
        <p className="text-muted-foreground">
          Manage your account settings and personal information.
        </p>
      </div>
      <Card>
        <CardHeader>
          <CardTitle>Personal Information</CardTitle>
          <CardDescription>Update your photo and personal details here.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="flex items-center gap-4">
            <Image
              src="https://picsum.photos/seed/user1/100/100"
              alt="User avatar"
              width={80}
              height={80}
              className="rounded-full"
              data-ai-hint="profile picture"
            />
            <Button variant="outline">Change Photo</Button>
          </div>
          <div className="grid gap-2">
            <Label htmlFor="name">Full Name</Label>
            <Input id="name" defaultValue="John Doe" />
          </div>
          <div className="grid gap-2">
            <Label htmlFor="email">Email</Label>
            <Input id="email" type="email" defaultValue="john.doe@example.com" />
          </div>
        </CardContent>
        <CardFooter className="border-t px-6 py-4 flex justify-between items-center">
          <Button>Save Changes</Button>
          <Button variant="destructive" onClick={() => router.push('/')}>Log Out</Button>
        </CardFooter>
      </Card>
    </div>
  )
}
