"use client"

import { useState } from "react"
import { Header } from "@/components/layout/header"
import { BalancesOverview } from "@/components/balances/balances-overview"
import { ReceiptGenerator } from "@/components/balances/receipt-generator"
import { Button } from "@/components/ui/button"
import { ArrowLeft } from "lucide-react"

// Mock data
const mockBalances = [
  {
    memberId: "1",
    memberName: "John Doe",
    totalPaid: 245.75,
    totalOwed: 198.5,
    netBalance: 47.25,
    expenses: [
      {
        id: "1",
        title: "Dinner at Italian Restaurant",
        amount: 39.19,
        date: "2024-03-20",
        status: "confirmed" as const,
      },
      { id: "2", title: "Grocery Shopping", amount: 25.0, date: "2024-03-18", status: "paid" as const },
      { id: "3", title: "Uber to Airport", amount: 18.1, date: "2024-03-15", status: "pending" as const },
    ],
  },
  {
    memberId: "2",
    memberName: "Jane Smith",
    totalPaid: 189.5,
    totalOwed: 212.75,
    netBalance: -23.25,
    expenses: [
      {
        id: "1",
        title: "Dinner at Italian Restaurant",
        amount: 39.19,
        date: "2024-03-20",
        status: "confirmed" as const,
      },
      { id: "2", title: "Grocery Shopping", amount: 30.0, date: "2024-03-18", status: "confirmed" as const },
    ],
  },
  {
    memberId: "3",
    memberName: "Mike Johnson",
    totalPaid: 145.25,
    totalOwed: 145.25,
    netBalance: 0,
    expenses: [
      { id: "1", title: "Dinner at Italian Restaurant", amount: 39.19, date: "2024-03-20", status: "paid" as const },
      { id: "2", title: "Grocery Shopping", amount: 20.0, date: "2024-03-18", status: "pending" as const },
      { id: "3", title: "Uber to Airport", amount: 27.15, date: "2024-03-15", status: "confirmed" as const },
    ],
  },
  {
    memberId: "4",
    memberName: "Sarah Wilson",
    totalPaid: 67.25,
    totalOwed: 91.25,
    netBalance: -24.0,
    expenses: [
      { id: "1", title: "Dinner at Italian Restaurant", amount: 39.18, date: "2024-03-20", status: "pending" as const },
      { id: "2", title: "Grocery Shopping", amount: 14.5, date: "2024-03-18", status: "pending" as const },
    ],
  },
]

const mockReceiptData = {
  groupName: "Weekend Trip",
  groupId: "group_123",
  dateRange: {
    from: "2024-03-15",
    to: "2024-03-20",
  },
  members: mockBalances,
  expenses: [
    {
      id: "1",
      title: "Dinner at Italian Restaurant",
      amount: 156.75,
      date: "2024-03-20",
      paidBy: "John Doe",
      splits: [
        { memberId: "1", memberName: "John Doe", amount: 39.19 },
        { memberId: "2", memberName: "Jane Smith", amount: 39.19 },
        { memberId: "3", memberName: "Mike Johnson", amount: 39.19 },
        { memberId: "4", memberName: "Sarah Wilson", amount: 39.18 },
      ],
    },
    {
      id: "2",
      title: "Grocery Shopping",
      amount: 89.5,
      date: "2024-03-18",
      paidBy: "Jane Smith",
      splits: [
        { memberId: "1", memberName: "John Doe", amount: 25.0 },
        { memberId: "2", memberName: "Jane Smith", amount: 30.0 },
        { memberId: "3", memberName: "Mike Johnson", amount: 20.0 },
        { memberId: "4", memberName: "Sarah Wilson", amount: 14.5 },
      ],
    },
    {
      id: "3",
      title: "Uber to Airport",
      amount: 45.25,
      date: "2024-03-15",
      paidBy: "Mike Johnson",
      splits: [
        { memberId: "1", memberName: "John Doe", amount: 18.1 },
        { memberId: "3", memberName: "Mike Johnson", amount: 27.15 },
      ],
    },
  ],
  summary: {
    totalExpenses: 291.5,
    totalMembers: 4,
    averagePerMember: 72.88,
  },
}

export default function BalancesPage() {
  const [showReceipt, setShowReceipt] = useState(false)

  const handleExportReceipt = () => {
    console.log("Exporting PDF receipt...")
    // In a real app, this would generate and download a PDF
    alert("PDF receipt would be downloaded here!")
  }

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="container mx-auto px-4 py-8">
        {showReceipt ? (
          <div className="space-y-6">
            <Button variant="ghost" onClick={() => setShowReceipt(false)} className="mb-4">
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back to Balances
            </Button>
            <ReceiptGenerator data={mockReceiptData} onExport={handleExportReceipt} />
          </div>
        ) : (
          <BalancesOverview groupId="1" groupName="Weekend Trip" balances={mockBalances} totalGroupExpenses={291.5} />
        )}
      </main>
    </div>
  )
}
