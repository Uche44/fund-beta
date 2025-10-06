"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { Download, Receipt, Calendar, Users } from "lucide-react"

interface ReceiptData {
  groupName: string
  groupId: string
  dateRange: {
    from: string
    to: string
  }
  members: Array<{
    id: string
    name: string
    email: string
    totalPaid: number
    totalOwed: number
    netBalance: number
  }>
  expenses: Array<{
    id: string
    title: string
    amount: number
    date: string
    paidBy: string
    splits: Array<{
      memberId: string
      memberName: string
      amount: number
    }>
  }>
  summary: {
    totalExpenses: number
    totalMembers: number
    averagePerMember: number
  }
}

interface ReceiptGeneratorProps {
  data: ReceiptData
  onExport: () => void
}

export function ReceiptGenerator({ data, onExport }: ReceiptGeneratorProps) {
  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
    }).format(amount)
  }

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
    })
  }

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center">
            <span className="text-primary-foreground font-bold text-xl">F</span>
          </div>
          <div>
            <h1 className="text-2xl font-bold">FundBeta Receipt</h1>
            <p className="text-muted-foreground">Group expense summary</p>
          </div>
        </div>
        <Button onClick={onExport}>
          <Download className="h-4 w-4 mr-2" />
          Export PDF
        </Button>
      </div>

      {/* Receipt Content */}
      <Card>
        <CardHeader className="text-center">
          <CardTitle className="text-xl">Expense Summary Receipt</CardTitle>
          <div className="flex items-center justify-center gap-6 text-sm text-muted-foreground">
            <div className="flex items-center gap-1">
              <Receipt className="h-4 w-4" />
              {data.groupName}
            </div>
            <div className="flex items-center gap-1">
              <Calendar className="h-4 w-4" />
              {formatDate(data.dateRange.from)} - {formatDate(data.dateRange.to)}
            </div>
            <div className="flex items-center gap-1">
              <Users className="h-4 w-4" />
              {data.summary.totalMembers} members
            </div>
          </div>
        </CardHeader>
        <CardContent className="space-y-6">
          {/* Summary */}
          <div className="grid gap-4 md:grid-cols-3">
            <div className="text-center p-4 bg-muted rounded-lg">
              <p className="text-sm text-muted-foreground">Total Expenses</p>
              <p className="text-2xl font-bold text-primary">{formatCurrency(data.summary.totalExpenses)}</p>
            </div>
            <div className="text-center p-4 bg-muted rounded-lg">
              <p className="text-sm text-muted-foreground">Total Members</p>
              <p className="text-2xl font-bold">{data.summary.totalMembers}</p>
            </div>
            <div className="text-center p-4 bg-muted rounded-lg">
              <p className="text-sm text-muted-foreground">Average per Member</p>
              <p className="text-2xl font-bold">{formatCurrency(data.summary.averagePerMember)}</p>
            </div>
          </div>

          <Separator />

          {/* Member Contributions */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Member Contributions</h3>
            <div className="space-y-3">
              {data.members.map((member) => (
                <div key={member.id} className="flex items-center justify-between p-3 bg-muted rounded-lg">
                  <div>
                    <p className="font-medium">{member.name}</p>
                    <p className="text-sm text-muted-foreground">{member.email}</p>
                  </div>
                  <div className="text-right">
                    <div className="grid grid-cols-3 gap-4 text-sm">
                      <div>
                        <p className="text-muted-foreground">Paid</p>
                        <p className="font-medium">{formatCurrency(member.totalPaid)}</p>
                      </div>
                      <div>
                        <p className="text-muted-foreground">Owed</p>
                        <p className="font-medium">{formatCurrency(member.totalOwed)}</p>
                      </div>
                      <div>
                        <p className="text-muted-foreground">Balance</p>
                        <p
                          className={`font-medium ${
                            member.netBalance > 0
                              ? "text-primary"
                              : member.netBalance < 0
                                ? "text-destructive"
                                : "text-muted-foreground"
                          }`}
                        >
                          {member.netBalance === 0
                            ? "Settled"
                            : member.netBalance > 0
                              ? `+${formatCurrency(member.netBalance)}`
                              : `-${formatCurrency(Math.abs(member.netBalance))}`}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <Separator />

          {/* Expense Details */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Expense Breakdown</h3>
            <div className="space-y-4">
              {data.expenses.map((expense) => (
                <div key={expense.id} className="border rounded-lg p-4">
                  <div className="flex items-start justify-between mb-3">
                    <div>
                      <h4 className="font-medium">{expense.title}</h4>
                      <p className="text-sm text-muted-foreground">
                        Paid by {expense.paidBy} on {formatDate(expense.date)}
                      </p>
                    </div>
                    <Badge variant="outline" className="text-lg font-semibold">
                      {formatCurrency(expense.amount)}
                    </Badge>
                  </div>
                  <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
                    {expense.splits.map((split) => (
                      <div key={split.memberId} className="flex justify-between text-sm p-2 bg-muted rounded">
                        <span>{split.memberName}</span>
                        <span className="font-medium">{formatCurrency(split.amount)}</span>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <Separator />

          {/* Footer */}
          <div className="text-center text-sm text-muted-foreground">
            <p>Generated by FundBeta on {formatDate(new Date().toISOString())}</p>
            <p>Group ID: {data.groupId}</p>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
