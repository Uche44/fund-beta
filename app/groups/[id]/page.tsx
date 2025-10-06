import { Header } from "@/components/layout/header"
import { GroupDetails } from "@/components/groups/group-details"
// import { ExpensesList } from "@/components/expenses/expenses-list"

// Mock data - in a real app, this would come from your database
const mockGroup = {
  id: "1",
  name: "Weekend Trip",
  description: "Cabin rental and activities for our annual weekend getaway",
  createdAt: "March 15, 2024",
  totalExpenses: 1247.5,
  memberCount: 6,
}

const mockMembers = [
  {
    id: "1",
    name: "John Doe",
    email: "john@example.com",
    isAdmin: true,
    balance: 45.5,
    joinedAt: "March 15, 2024",
  },
  {
    id: "2",
    name: "Jane Smith",
    email: "jane@example.com",
    isAdmin: false,
    balance: -23.75,
    joinedAt: "March 15, 2024",
  },
  {
    id: "3",
    name: "Mike Johnson",
    email: "mike@example.com",
    isAdmin: false,
    balance: 0,
    joinedAt: "March 16, 2024",
  },
  {
    id: "4",
    name: "Sarah Wilson",
    email: "sarah@example.com",
    isAdmin: false,
    balance: 67.25,
    joinedAt: "March 16, 2024",
  },
  {
    id: "5",
    name: "Tom Brown",
    email: "tom@example.com",
    isAdmin: false,
    balance: -15.0,
    joinedAt: "March 17, 2024",
  },
  {
    id: "6",
    name: "Lisa Davis",
    email: "lisa@example.com",
    isAdmin: false,
    balance: 89.0,
    joinedAt: "March 17, 2024",
  },
]

export default function GroupPage({ params }: { params: { id: string } }) {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="container mx-auto px-4 py-8">
        <GroupDetails group={mockGroup} members={mockMembers} isCurrentUserAdmin={true} />
      </main>
    </div>
  )
}
