import { X, Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

interface ProjectSidebarProps {
  isOpen: boolean;
  onClose: () => void;
}

export function ProjectSidebar({ isOpen, onClose }: ProjectSidebarProps) {
  return (
    <div
      className={`fixed top-0 left-0 bottom-0 h-screen w-64 bg-background border-r shadow-lg z-50 transform transition-transform duration-300 ease-in-out flex flex-col ${
        isOpen ? "translate-x-0" : "-translate-x-full"
      }`}
    >
      <div className="flex items-center justify-between p-4 border-b">
        <h2 className="text-lg font-semibold">Projects</h2>
        <Button variant="ghost" size="icon" onClick={onClose}>
          <X className="h-4 w-4" />
        </Button>
      </div>

      <div className="flex-1 overflow-y-auto p-4">
        <Tabs defaultValue="my-projects" className="w-full">
          <TabsList className="w-full grid grid-cols-2">
            <TabsTrigger value="my-projects">My</TabsTrigger>
            <TabsTrigger value="shared">Shared</TabsTrigger>
          </TabsList>
          <TabsContent value="my-projects" className="mt-4">
            <div className="flex flex-col items-center justify-center h-32 text-muted-foreground text-sm border border-dashed rounded-md">
              No projects found.
            </div>
          </TabsContent>
          <TabsContent value="shared" className="mt-4">
            <div className="flex flex-col items-center justify-center h-32 text-muted-foreground text-sm border border-dashed rounded-md">
              No shared projects.
            </div>
          </TabsContent>
        </Tabs>
      </div>

      <div className="p-4 border-t">
        <Button className="w-full flex items-center justify-center gap-2">
          <Plus className="h-4 w-4" />
          New Project
        </Button>
      </div>
    </div>
  );
}
