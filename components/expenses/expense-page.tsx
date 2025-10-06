"use client";

import { useState } from "react";
import { Header } from "@/components/layout/header";
import { ExpensesList } from "@/components/expenses/expenses-list";
import { AddExpenseForm } from "@/components/expenses/add-expense-form";

// Mock data
const mockMembers = [
  { id: "1", name: "John Doe", email: "john@example.com" },
  { id: "2", name: "Jane Smith", email: "jane@example.com" },
  { id: "3", name: "Mike Johnson", email: "mike@example.com" },
  { id: "4", name: "Sarah Wilson", email: "sarah@example.com" },
];

const mockExpenses = [
  {
    id: "1",
    title: "Dinner at Italian Restaurant",
    amount: 156.75,
    description: "Team dinner after project completion",
    paidBy: { id: "1", name: "John Doe" },
    date: "2024-03-20",
    status: "confirmed" as const,
    splitType: "equal" as const,
    splits: [
      {
        memberId: "1",
        memberName: "John Doe",
        amount: 39.19,
        status: "confirmed" as const,
      },
      {
        memberId: "2",
        memberName: "Jane Smith",
        amount: 39.19,
        status: "confirmed" as const,
      },
      {
        memberId: "3",
        memberName: "Mike Johnson",
        amount: 39.19,
        status: "paid" as const,
      },
      {
        memberId: "4",
        memberName: "Sarah Wilson",
        amount: 39.18,
        status: "pending" as const,
      },
    ],
  },
  {
    id: "2",
    title: "Grocery Shopping",
    amount: 89.5,
    description: "Weekly groceries for the house",
    paidBy: { id: "2", name: "Jane Smith" },
    date: "2024-03-18",
    status: "paid" as const,
    splitType: "custom" as const,
    splits: [
      {
        memberId: "1",
        memberName: "John Doe",
        amount: 25.0,
        status: "paid" as const,
      },
      {
        memberId: "2",
        memberName: "Jane Smith",
        amount: 30.0,
        status: "confirmed" as const,
      },
      {
        memberId: "3",
        memberName: "Mike Johnson",
        amount: 20.0,
        status: "pending" as const,
      },
      {
        memberId: "4",
        memberName: "Sarah Wilson",
        amount: 14.5,
        status: "pending" as const,
      },
    ],
  },
  {
    id: "3",
    title: "Uber to Airport",
    amount: 45.25,
    paidBy: { id: "3", name: "Mike Johnson" },
    date: "2024-03-15",
    status: "pending" as const,
    splitType: "percentage" as const,
    splits: [
      {
        memberId: "1",
        memberName: "John Doe",
        amount: 18.1,
        status: "pending" as const,
      },
      {
        memberId: "3",
        memberName: "Mike Johnson",
        amount: 27.15,
        status: "confirmed" as const,
      },
    ],
  },
];

export default function ExpensesPage() {
  const [showAddForm, setShowAddForm] = useState(false);
  const [expenses, setExpenses] = useState(mockExpenses);

  const handleAddExpense = (newExpense: any) => {
    const expense = {
      ...newExpense,
      id: Date.now().toString(),
      status: "pending" as const,
      paidBy: mockMembers.find((m) => m.id === newExpense.paidBy)!,
      splits: newExpense.splits.map((split: any) => ({
        ...split,
        memberName:
          mockMembers.find((m) => m.id === split.memberId)?.name || "",
        status: "pending" as const,
      })),
    };
    setExpenses([expense, ...expenses]);
    setShowAddForm(false);
  };

  return (
    <div className="min-h-screen bg-background">
    
      <main className="container mx-auto px-4 py-8">
        {showAddForm ? (
          <AddExpenseForm
            groupId="1"
            members={mockMembers}
            onSubmit={handleAddExpense}
            onCancel={() => setShowAddForm(false)}
          />
        ) : (
          <ExpensesList
            expenses={expenses}
            onAddExpense={() => setShowAddForm(true)}
          />
        )}
      </main>
    </div>
  );
}
