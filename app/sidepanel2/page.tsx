import Sidebar, { SidebarItem } from "@/components/ui/nimone-sidebar"
import { BarChart3, Settings, MessageSquare, Home, Package } from "lucide-react"

export default function SidePanelPage() {
  return (
    <div className="flex">
      <Sidebar>
        <SidebarItem icon={<Home size={20} />} text="Home" active={true} alert={false} />
        <SidebarItem icon={<BarChart3 size={20} />} text="Analytics" active={false} alert={true} />
        <SidebarItem icon={<Package size={20} />} text="Products" active={false} alert={false} />
        <SidebarItem icon={<MessageSquare size={20} />} text="Messages" active={false} alert={false} />
        <SidebarItem icon={<Settings size={20} />} text="Settings" active={false} alert={false} />
      </Sidebar>
      <main className="flex-1 p-8">
        <h1 className="text-3xl font-bold">Welcome to Sidebar Demo</h1>
        <p className="text-gray-600 mt-2">Click the chevron icon to collapse/expand the sidebar</p>
      </main>
    </div>
  )
}