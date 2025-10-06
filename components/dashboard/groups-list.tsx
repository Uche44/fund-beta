"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Search, Users, Plus, Crown } from "lucide-react"
import Link from "next/link"

interface Group {
  id: string
  name: string
  description: string
  memberCount: number
  isAdmin: boolean
  balance: number
  lastActivity: string
}

interface GroupsListProps {
  groups: Group[]
}

export function GroupsList({ groups }: GroupsListProps) {
  const [searchTerm, setSearchTerm] = useState("")

  const filteredGroups = groups.filter((group) => group.name.toLowerCase().includes(searchTerm.toLowerCase()))

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
    }).format(Math.abs(amount))
  }

  const getBalanceColor = (balance: number) => {
    if (balance > 0) return "text-primary"
    if (balance < 0) return "text-destructive"
    return "text-muted-foreground"
  }

  const getBalanceText = (balance: number) => {
    if (balance > 0) return `You are owed ${formatCurrency(balance)}`
    if (balance < 0) return `You owe ${formatCurrency(balance)}`
    return "All settled up"
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-foreground">Your Groups</h2>
          <p className="text-muted-foreground">Manage your expense groups</p>
        </div>
        <Button asChild>
          <Link href="/groups/new">
            <Plus className="h-4 w-4 mr-2" />
            Create Group
          </Link>
        </Button>
      </div>

      <div className="relative">
        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
        <Input
          placeholder="Search groups..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="pl-10"
        />
      </div>

      {filteredGroups.length === 0 ? (
        <Card>
          <CardContent className="flex flex-col items-center justify-center py-12">
            <Users className="h-12 w-12 text-muted-foreground mb-4" />
            <h3 className="text-lg font-semibold text-foreground mb-2">
              {searchTerm ? "No groups found" : "No groups yet"}
            </h3>
            <p className="text-muted-foreground text-center mb-4">
              {searchTerm
                ? "Try adjusting your search terms"
                : "Create your first group to start splitting expenses with friends"}
            </p>
            {!searchTerm && (
              <Button asChild>
                <Link href="/groups/new">
                  <Plus className="h-4 w-4 mr-2" />
                  Create Your First Group
                </Link>
              </Button>
            )}
          </CardContent>
        </Card>
      ) : (
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {filteredGroups.map((group) => (
            <Card key={group.id} className="hover:bg-card/80 transition-colors cursor-pointer">
              <Link href={`/groups/${group.id}`}>
                <CardHeader className="pb-3">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <CardTitle className="text-lg text-foreground flex items-center gap-2">
                        {group.name}
                        {group.isAdmin && <Crown className="h-4 w-4 text-primary" />}
                      </CardTitle>
                      <p className="text-sm text-muted-foreground mt-1">{group.description}</p>
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="pt-0">
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center text-sm text-muted-foreground">
                        <Users className="h-4 w-4 mr-1" />
                        {group.memberCount} members
                      </div>
                      <Badge variant={group.isAdmin ? "default" : "secondary"}>
                        {group.isAdmin ? "Admin" : "Member"}
                      </Badge>
                    </div>

                    <div className="border-t pt-3">
                      <p className={`text-sm font-medium ${getBalanceColor(group.balance)}`}>
                        {getBalanceText(group.balance)}
                      </p>
                      <p className="text-xs text-muted-foreground mt-1">Last activity: {group.lastActivity}</p>
                    </div>
                  </div>
                </CardContent>
              </Link>
            </Card>
          ))}
        </div>
      )}
    </div>
  )
}
