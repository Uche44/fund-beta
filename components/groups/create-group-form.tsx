"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { X, Plus, Mail, UserPlus } from "lucide-react"
import { useRouter } from "next/navigation"

interface Member {
  id: string
  email: string
  name?: string
  isRegistered: boolean
}

export function CreateGroupForm() {
  const router = useRouter()
  const [isLoading, setIsLoading] = useState(false)
  const [groupName, setGroupName] = useState("")
  const [description, setDescription] = useState("")
  const [memberEmail, setMemberEmail] = useState("")
  const [members, setMembers] = useState<Member[]>([])

  const handleAddMember = () => {
    if (!memberEmail.trim()) return

    // Simulate checking if user is registered
    const isRegistered = Math.random() > 0.5
    const newMember: Member = {
      id: Date.now().toString(),
      email: memberEmail.trim(),
      name: isRegistered ? `User ${members.length + 1}` : undefined,
      isRegistered,
    }

    setMembers([...members, newMember])
    setMemberEmail("")
  }

  const handleRemoveMember = (memberId: string) => {
    setMembers(members.filter((m) => m.id !== memberId))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)

    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1000))

    console.log("Creating group:", { groupName, description, members })

    // Redirect to the new group page
    router.push("/groups/1")
  }

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="text-2xl">Create New Group</CardTitle>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="space-y-2">
              <Label htmlFor="group-name">Group Name</Label>
              <Input
                id="group-name"
                placeholder="e.g., Weekend Trip, Roommates, Office Lunch"
                value={groupName}
                onChange={(e) => setGroupName(e.target.value)}
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="description">Description</Label>
              <Textarea
                id="description"
                placeholder="Brief description of what this group is for..."
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                rows={3}
              />
            </div>

            <div className="space-y-4">
              <Label>Add Members</Label>
              <div className="flex gap-2">
                <Input
                  placeholder="Enter email address"
                  value={memberEmail}
                  onChange={(e) => setMemberEmail(e.target.value)}
                  onKeyPress={(e) => e.key === "Enter" && (e.preventDefault(), handleAddMember())}
                />
                <Button type="button" onClick={handleAddMember} variant="outline">
                  <Plus className="h-4 w-4" />
                </Button>
              </div>

              {members.length > 0 && (
                <div className="space-y-2">
                  <p className="text-sm text-muted-foreground">
                    {members.length} member{members.length !== 1 ? "s" : ""} added
                  </p>
                  <div className="space-y-2">
                    {members.map((member) => (
                      <div key={member.id} className="flex items-center justify-between p-3 bg-muted rounded-lg">
                        <div className="flex items-center gap-3">
                          <div className="w-8 h-8 bg-primary/10 rounded-full flex items-center justify-center">
                            {member.isRegistered ? (
                              <UserPlus className="h-4 w-4 text-primary" />
                            ) : (
                              <Mail className="h-4 w-4 text-muted-foreground" />
                            )}
                          </div>
                          <div>
                            <p className="text-sm font-medium">{member.name || member.email}</p>
                            {member.name && <p className="text-xs text-muted-foreground">{member.email}</p>}
                          </div>
                        </div>
                        <div className="flex items-center gap-2">
                          <Badge variant={member.isRegistered ? "default" : "secondary"}>
                            {member.isRegistered ? "Registered" : "Will be invited"}
                          </Badge>
                          <Button type="button" variant="ghost" size="sm" onClick={() => handleRemoveMember(member.id)}>
                            <X className="h-4 w-4" />
                          </Button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            <div className="flex gap-3 pt-4">
              <Button type="submit" disabled={isLoading || !groupName.trim()}>
                {isLoading ? "Creating..." : "Create Group"}
              </Button>
              <Button type="button" variant="outline" onClick={() => router.back()}>
                Cancel
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  )
}
