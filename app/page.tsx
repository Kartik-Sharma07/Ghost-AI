"use client";

import { useState } from "react";
import { EditorNavbar } from "@/components/editor/EditorNavbar";
import { ProjectSidebar } from "@/components/editor/ProjectSidebar";

export default function Home() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col pt-14">
      <EditorNavbar
        isSidebarOpen={isSidebarOpen}
        onToggleSidebar={() => setIsSidebarOpen(!isSidebarOpen)}
      />
      
      <ProjectSidebar
        isOpen={isSidebarOpen}
        onClose={() => setIsSidebarOpen(false)}
      />

      <main className="flex-1 flex flex-col pl-0 transition-all duration-300">
        <div className="flex-1 flex items-center justify-center text-muted-foreground">
          Editor Canvas Placeholder
        </div>
      </main>
    </div>
  );
}
