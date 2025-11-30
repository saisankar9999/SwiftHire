"use client"

import {
  Avatar,
  AvatarFallback,
  AvatarImage,
} from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { CANDIDATE_PROFILE } from "@/lib/data"
import { LogOut, Settings, User } from "lucide-react"
import Image from "next/image"

export function UserNav() {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="ghost" className="relative h-10 w-full justify-start gap-2 px-2">
           <Avatar className="h-8 w-8">
              <Image src={`https://i.pravatar.cc/150?u=${CANDIDATE_PROFILE.email}`} alt={CANDIDATE_PROFILE.name} width={32} height={32} />
              <AvatarFallback>{CANDIDATE_PROFILE.name.charAt(0)}</AvatarFallback>
            </Avatar>
            <div className="flex flex-col items-start text-left">
                <p className="text-sm font-medium leading-none">{CANDIDATE_PROFILE.name}</p>
                <p className="text-xs leading-none text-muted-foreground">{CANDIDATE_PROFILE.email}</p>
            </div>
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent className="w-56" align="end" forceMount>
        <DropdownMenuLabel className="font-normal">
          <div className="flex flex-col space-y-1">
            <p className="text-sm font-medium leading-none">{CANDIDATE_PROFILE.name}</p>
            <p className="text-xs leading-none text-muted-foreground">
              {CANDIDATE_PROFILE.email}
            </p>
          </div>
        </DropdownMenuLabel>
        <DropdownMenuSeparator />
        <DropdownMenuGroup>
          <DropdownMenuItem>
            <User className="mr-2 h-4 w-4" />
            <span>Profile</span>
          </DropdownMenuItem>
          <DropdownMenuItem>
            <Settings className="mr-2 h-4 w-4" />
            <span>Settings</span>
          </DropdownMenuItem>
        </DropdownMenuGroup>
        <DropdownMenuSeparator />
        <DropdownMenuItem>
          <LogOut className="mr-2 h-4 w-4" />
          <span>Log out</span>
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
