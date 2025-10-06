import { Header } from "@/components/layout/header"
import { CreateGroupForm } from "@/components/groups/create-group-form"

export default function NewGroupPage() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="container mx-auto px-4 py-8">
        <CreateGroupForm />
      </main>
    </div>
  )
}
