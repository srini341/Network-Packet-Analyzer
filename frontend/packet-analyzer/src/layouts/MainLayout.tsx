// src/layouts/MainLayout.tsx
import { ReactNode, useState } from "react";
import { Button } from "../components/ui/button";
import { Moon, Sun, LayoutDashboard, FileText, Settings } from "lucide-react";

export default function MainLayout({ children }: { children: ReactNode }) {
  const [darkMode, setDarkMode] = useState(false);

  return (
    <div className={darkMode ? "dark" : ""}>
      <div className="flex h-screen bg-gradient-to-br from-blue-100 via-purple-100 to-pink-100 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
        {/* Sidebar */}
        <aside className="w-64 bg-gradient-to-b from-blue-600 to-purple-600 dark:from-gray-800 dark:to-gray-900 text-white shadow-xl flex flex-col">
          <div className="p-6 text-2xl font-extrabold tracking-wide">
            Packet Analyzer
          </div>

          <nav className="mt-6 flex flex-col gap-2 px-4">
            <Button
              variant="ghost"
              className="justify-start text-white hover:bg-blue-700"
            >
              <LayoutDashboard className="mr-2 h-5 w-5" />
              Dashboard
            </Button>
            <Button
              variant="ghost"
              className="justify-start text-white hover:bg-purple-700"
            >
              <FileText className="mr-2 h-5 w-5" />
              Logs
            </Button>
            <Button
              variant="ghost"
              className="justify-start text-white hover:bg-pink-700"
            >
              <Settings className="mr-2 h-5 w-5" />
              Settings
            </Button>
          </nav>

          {/* Dark Mode Toggle */}
          <div className="mt-auto p-4">
            <Button
              variant="outline"
              className="w-full flex items-center justify-center text-white border-white hover:bg-white hover:text-blue-600"
              onClick={() => setDarkMode(!darkMode)}
            >
              {darkMode ? (
                <>
                  <Sun className="mr-2 h-5 w-5" /> Light Mode
                </>
              ) : (
                <>
                  <Moon className="mr-2 h-5 w-5" /> Dark Mode
                </>
              )}
            </Button>
          </div>
        </aside>

        {/* Main content area */}
        <main className="flex-1 p-6 overflow-y-auto">
          <div className="bg-white/70 dark:bg-gray-800/70 backdrop-blur-xl shadow-lg rounded-2xl p-6">
            {children}
          </div>
        </main>
      </div>
    </div>
  );
}
