import { Header } from "@/components/layout/header"
import { SummaryCards } from "@/components/dashboard/summary-cards"
import { GroupsList } from "@/components/dashboard/groups-list"

// Mock data - in a real app, this would come from your database
const mockSummaryData = {
  totalSpent: 1247.5,
  totalOwed: 156.75,
  totalOwedToYou: 89.25,
}

const mockGroups = [
  {
    id: "1",
    name: "Weekend Trip",
    description: "Cabin rental and activities",
    memberCount: 6,
    isAdmin: true,
    balance: 45.5,
    lastActivity: "2 days ago",
  },
  {
    id: "2",
    name: "Roommates",
    description: "Monthly household expenses",
    memberCount: 4,
    isAdmin: false,
    balance: -23.75,
    lastActivity: "1 week ago",
  },
  {
    id: "3",
    name: "Dinner Club",
    description: "Weekly restaurant outings",
    memberCount: 8,
    isAdmin: true,
    balance: 0,
    lastActivity: "3 days ago",
  },
  {
    id: "4",
    name: "Office Lunch",
    description: "Team lunch expenses",
    memberCount: 12,
    isAdmin: false,
    balance: 67.25,
    lastActivity: "5 days ago",
  },
]

export default function DashboardPage() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="container mx-auto px-4 py-8">
        <div className="space-y-8">
          {/* Welcome Section */}
          <div>
            <h1 className="text-3xl font-bold text-foreground mb-2">Welcome back!</h1>
            <p className="text-muted-foreground">Here's your expense overview</p>
          </div>

          {/* Summary Cards */}
          <SummaryCards
            totalSpent={mockSummaryData.totalSpent}
            totalOwed={mockSummaryData.totalOwed}
            totalOwedToYou={mockSummaryData.totalOwedToYou}
          />

          {/* Groups List */}
          <GroupsList groups={mockGroups} />
        </div>
      </main>
    </div>
  )
}
