"use client";

import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Input } from "@/components/ui/input";
import {
  Users,
  Crown,
  Plus,
  Settings,
  DollarSign,
  TrendingUp,
  TrendingDown,
} from "lucide-react";
// import { ExpensesList } from "../expenses/expenses-list";
import ExpensesPage from "../expenses/expense-page";

interface Member {
  id: string;
  name: string;
  email: string;
  isAdmin: boolean;
  balance: number;
  joinedAt: string;
}

interface GroupDetailsProps {
  group: {
    id: string;
    name: string;
    description: string;
    createdAt: string;
    totalExpenses: number;
    memberCount: number;
  };
  members: Member[];
  isCurrentUserAdmin: boolean;
}

export function GroupDetails({
  group,
  members,
  isCurrentUserAdmin,
}: GroupDetailsProps) {
  const [newMemberEmail, setNewMemberEmail] = useState("");
  const [isInviting, setIsInviting] = useState(false);

  const handleInviteMember = async () => {
    if (!newMemberEmail.trim()) return;

    setIsInviting(true);
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1000));

    console.log("Inviting member:", newMemberEmail);
    setNewMemberEmail("");
    setIsInviting(false);
  };

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
    }).format(Math.abs(amount));
  };

  const getBalanceColor = (balance: number) => {
    if (balance > 0) return "text-primary";
    if (balance < 0) return "text-destructive";
    return "text-muted-foreground";
  };

  const getBalanceIcon = (balance: number) => {
    if (balance > 0) return <TrendingUp className="h-4 w-4" />;
    if (balance < 0) return <TrendingDown className="h-4 w-4" />;
    return <DollarSign className="h-4 w-4" />;
  };

  return (
    <>
      <div className="w-full h-fit">
        {/* Group Header */}
        <Card className="">
          <CardHeader>
            <div className="flex items-start justify-between">
              <div>
                <CardTitle className="text-2xl">{group.name}</CardTitle>
                <p className="text-muted-foreground mt-1">
                  {group.description}
                </p>
                <div className="flex items-center gap-4 mt-3 text-sm text-muted-foreground">
                  <span>Created {group.createdAt}</span>
                  <span>•</span>
                  <span>
                    {formatCurrency(group.totalExpenses)} total expenses
                  </span>
                </div>
              </div>
              {isCurrentUserAdmin && (
                <Button
                  variant="outline"
                  size="sm"
                >
                  <Settings className="h-4 w-4 mr-2" />
                  Settings
                </Button>
              )}
            </div>
          </CardHeader>
        </Card>

        {/* group expenses */}

        <ExpensesPage />
        {/* Members Section */}
        <Card className="mt-4">
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle className="flex items-center gap-2">
                <Users className="h-5 w-5" />
                Members ({members.length})
              </CardTitle>
              {isCurrentUserAdmin && (
                <div className="flex gap-2">
                  <Input
                    placeholder="Enter email to invite"
                    value={newMemberEmail}
                    onChange={(e) => setNewMemberEmail(e.target.value)}
                    className="w-48"
                    onKeyPress={(e) =>
                      e.key === "Enter" && handleInviteMember()
                    }
                  />
                  <Button
                    onClick={handleInviteMember}
                    disabled={isInviting || !newMemberEmail.trim()}
                    size="sm"
                  >
                    {isInviting ? (
                      "Inviting..."
                    ) : (
                      <>
                        <Plus className="h-4 w-4 mr-2" />
                        Invite
                      </>
                    )}
                  </Button>
                </div>
              )}
            </div>
          </CardHeader>
          <CardContent>
            <div className="space-y-4 md:grid md:grid-cols-2 md:gap-3">
              {members.map((member) => (
                <div
                  key={member.id}
                  className="flex items-center justify-between p-4 bg-muted rounded-lg"
                >
                  <div className="flex items-center gap-3">
                    <Avatar>
                      <AvatarFallback className="bg-primary/10 text-primary">
                        {member.name
                          .split(" ")
                          .map((n) => n[0])
                          .join("")
                          .toUpperCase()}
                      </AvatarFallback>
                    </Avatar>
                    <div>
                      <div className="flex items-center gap-2">
                        <p className="font-medium">{member.name}</p>
                        {member.isAdmin && (
                          <Crown className="h-4 w-4 text-primary" />
                        )}
                      </div>
                      <p className="text-sm text-muted-foreground">
                        {member.email}
                      </p>
                      <p className="text-xs text-muted-foreground">
                        Joined {member.joinedAt}
                      </p>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="flex items-center gap-2">
                      <Badge variant={member.isAdmin ? "default" : "secondary"}>
                        {member.isAdmin ? "Admin" : "Member"}
                      </Badge>
                    </div>
                    <div
                      className={`flex items-center gap-1 mt-2 ${getBalanceColor(
                        member.balance
                      )}`}
                    >
                      {getBalanceIcon(member.balance)}
                      <span className="text-sm font-medium">
                        {member.balance === 0
                          ? "Settled"
                          : formatCurrency(member.balance)}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Quick Actions */}

      <div className="grid gap-4 md:grid-cols-2 mt-4">
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
                <Plus className="h-6 w-6 text-primary" />
              </div>
              <div>
                <h3 className="font-semibold">Add Expense</h3>
                <p className="text-sm text-muted-foreground">
                  Record a new group expense
                </p>
              </div>
            </div>
            <Button className="w-full mt-4">Add New Expense</Button>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
                <DollarSign className="h-6 w-6 text-primary" />
              </div>
              <div>
                <h3 className="font-semibold">View Balances</h3>
                <p className="text-sm text-muted-foreground">
                  See who owes what
                </p>
              </div>
            </div>
            <Button
              variant="outline"
              className="w-full mt-4 bg-transparent"
            >
              View All Balances
            </Button>
          </CardContent>
        </Card>
      </div>
    </>
  );
}
