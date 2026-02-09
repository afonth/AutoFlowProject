import { ResizableHandle, ResizablePanel, ResizablePanelGroup } from '@/components/ui/resizable';

export function CatalogoPiezasResizableComponent() {
  return (
    <ResizablePanelGroup orientation="horizontal" className="h-full w-full rounded-lg border">
      <ResizablePanel defaultSize={25} minSize={20}>
        <div className="h-full p-4">
          <span className="font-semibold">Marcas</span>
        </div>
      </ResizablePanel>

      <ResizableHandle withHandle />

      <ResizablePanel defaultSize={75}>
        <div className="h-full p-4">
          <span className="font-semibold">Items</span>
        </div>
      </ResizablePanel>
    </ResizablePanelGroup>
  );
}
