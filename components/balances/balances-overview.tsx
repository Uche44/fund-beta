"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Progress } from "@/components/ui/progress"
import { TrendingUp, TrendingDown, DollarSign, Receipt, Download, ArrowRight } from "lucide-react"

interface Balance {
  memberId: string
  memberName: string
  totalPaid: number
  totalOwed: number
  netBalance: number
  expenses: Array<{
    id: string
    title: string
    amount: number
    date: string
    status: "pending" | "paid" | "confirmed"
  }>
}

interface BalancesOverviewProps {
  groupId: string
  groupName: string
  balances: Balance[]
  totalGroupExpenses: number
}

export function BalancesOverview({ groupId, groupName, balances, totalGroupExpenses }: BalancesOverviewProps) {
  const [selectedMember, setSelectedMember] = useState<string | null>(null)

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

  const getBalanceIcon = (balance: number) => {
    if (balance > 0) return <TrendingUp className="h-4 w-4" />
    if (balance < 0) return <TrendingDown className="h-4 w-4" />
    return <DollarSign className="h-4 w-4" />
  }

  const getBalanceText = (balance: number) => {
    if (balance > 0) return `Gets back ${formatCurrency(balance)}`
    if (balance < 0) return `Owes ${formatCurrency(balance)}`
    return "All settled up"
  }

  const handleExportReceipt = () => {
    console.log("Exporting receipt for group:", groupId)
    // In a real app, this would generate and download a PDF
  }

  const selectedBalance = selectedMember ? balances.find((b) => b.memberId === selectedMember) : null

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold">Group Balances</h2>
          <p className="text-muted-foreground">
            {groupName} • {formatCurrency(totalGroupExpenses)} total expenses
          </p>
        </div>
        <Button onClick={handleExportReceipt} variant="outline">
          <Download className="h-4 w-4 mr-2" />
          Export Receipt
        </Button>
      </div>

      {/* Summary Cards */}
      <div className="grid gap-4 md:grid-cols-3">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Total Expenses</CardTitle>
            <DollarSign className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{formatCurrency(totalGroupExpenses)}</div>
            <p className="text-xs text-muted-foreground">Across all members</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Outstanding</CardTitle>
            <TrendingDown className="h-4 w-4 text-destructive" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-destructive">
              {formatCurrency(balances.reduce((sum, b) => sum + Math.max(0, -b.netBalance), 0))}
            </div>
            <p className="text-xs text-muted-foreground">Still owed</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Settled</CardTitle>
            <TrendingUp className="h-4 w-4 text-primary" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-primary">
              {formatCurrency(balances.reduce((sum, b) => sum + Math.max(0, b.netBalance), 0))}
            </div>
            <p className="text-xs text-muted-foreground">To be returned</p>
          </CardContent>
        </Card>
      </div>

      {/* Balances List */}
      <div className="grid gap-6 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Member Balances</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {balances.map((balance) => (
              <div
                key={balance.memberId}
                className={`p-4 rounded-lg border cursor-pointer transition-colors ${
                  selectedMember === balance.memberId ? "bg-primary/5 border-primary" : "bg-muted hover:bg-muted/80"
                }`}
                onClick={() => setSelectedMember(balance.memberId)}
              >
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-3">
                    <Avatar>
                      <AvatarFallback className="bg-primary/10 text-primary">
                        {balance.memberName
                          .split(" ")
                          .map((n) => n[0])
                          .join("")
                          .toUpperCase()}
                      </AvatarFallback>
                    </Avatar>
                    <div>
                      <p className="font-medium">{balance.memberName}</p>
                      <p className={`text-sm ${getBalanceColor(balance.netBalance)}`}>
                        {getBalanceText(balance.netBalance)}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className={`flex items-center gap-1 ${getBalanceColor(balance.netBalance)}`}>
                      {getBalanceIcon(balance.netBalance)}
                      <span className="font-semibold">{formatCurrency(balance.netBalance)}</span>
                    </div>
                    <ArrowRight className="h-4 w-4 text-muted-foreground" />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div>
                    <p className="text-muted-foreground">Total Paid</p>
                    <p className="font-medium">{formatCurrency(balance.totalPaid)}</p>
                  </div>
                  <div>
                    <p className="text-muted-foreground">Total Owed</p>
                    <p className="font-medium">{formatCurrency(balance.totalOwed)}</p>
                  </div>
                </div>

                {balance.totalOwed > 0 && (
                  <div className="mt-3">
                    <div className="flex justify-between text-xs text-muted-foreground mb-1">
                      <span>Payment Progress</span>
                      <span>{Math.round((balance.totalPaid / balance.totalOwed) * 100)}%</span>
                    </div>
                    <Progress value={(balance.totalPaid / balance.totalOwed) * 100} className="h-2" />
                  </div>
                )}
              </div>
            ))}
          </CardContent>
        </Card>

        {/* Member Details */}
        <Card>
          <CardHeader>
            <CardTitle>{selectedBalance ? `${selectedBalance.memberName}'s Details` : "Select a member"}</CardTitle>
          </CardHeader>
          <CardContent>
            {selectedBalance ? (
              <div className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div className="p-3 bg-muted rounded-lg">
                    <p className="text-sm text-muted-foreground">Total Paid</p>
                    <p className="text-lg font-semibold text-primary">{formatCurrency(selectedBalance.totalPaid)}</p>
                  </div>
                  <div className="p-3 bg-muted rounded-lg">
                    <p className="text-sm text-muted-foreground">Total Owed</p>
                    <p className="text-lg font-semibold text-destructive">
                      {formatCurrency(selectedBalance.totalOwed)}
                    </p>
                  </div>
                </div>

                <div className="p-4 bg-primary/5 rounded-lg border border-primary/20">
                  <div className="flex items-center gap-2 mb-2">
                    {getBalanceIcon(selectedBalance.netBalance)}
                    <span className="font-medium">Net Balance</span>
                  </div>
                  <p className={`text-xl font-bold ${getBalanceColor(selectedBalance.netBalance)}`}>
                    {getBalanceText(selectedBalance.netBalance)}
                  </p>
                </div>

                <div>
                  <h4 className="font-medium mb-3">Recent Expenses ({selectedBalance.expenses.length})</h4>
                  <div className="space-y-2 max-h-64 overflow-y-auto">
                    {selectedBalance.expenses.map((expense) => (
                      <div key={expense.id} className="flex items-center justify-between p-2 bg-muted rounded">
                        <div>
                          <p className="text-sm font-medium">{expense.title}</p>
                          <p className="text-xs text-muted-foreground">{new Date(expense.date).toLocaleDateString()}</p>
                        </div>
                        <div className="flex items-center gap-2">
                          <span className="text-sm font-medium">{formatCurrency(expense.amount)}</span>
                          <Badge variant={expense.status === "confirmed" ? "default" : "secondary"} className="text-xs">
                            {expense.status}
                          </Badge>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ) : (
              <div className="flex flex-col items-center justify-center py-12 text-center">
                <Receipt className="h-12 w-12 text-muted-foreground mb-4" />
                <p className="text-muted-foreground">Click on a member to view their detailed balance breakdown</p>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
