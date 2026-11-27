import { DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Tabs as RawTabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { OVEN_CED_CONFIG, type OvenCedKey } from "@/lib/mock-data";
import OvenCEDLayoutPng from "@/assets/Oven-CED-Layout.png";
import OvenCEDLayout2Png from "@/assets/Oven-CED-Layout-2.png";

interface OvenCedLayoutDialogContentProps {
  activeTab: OvenCedKey;
  onTabChange: (tab: OvenCedKey) => void;
}

/**
 * Shared content for the Oven CED Layout Diagram popup with Oven 1 / Oven 2 tabs,
 * temperature summary cards, and the corresponding layout diagram image.
 */
export function OvenCedLayoutDialogContent({ activeTab, onTabChange }: OvenCedLayoutDialogContentProps) {
  const config = OVEN_CED_CONFIG[activeTab];
  const layoutImage = activeTab === "oven-1" ? OvenCEDLayoutPng : OvenCEDLayout2Png;

  return (
    <>
      <DialogHeader className="flex flex-row items-center justify-between gap-3 pr-8 space-y-0 flex-wrap">
        <DialogTitle>Oven CED ({config.label}) - Layout Diagram & Temperatures</DialogTitle>
        <RawTabs value={activeTab} onValueChange={(value) => onTabChange(value as OvenCedKey)}>
          <TabsList className="bg-gray-100 dark:bg-gray-700/60 rounded-xl p-1 h-auto">
            <TabsTrigger
              value="oven-1"
              className="text-gray-500 dark:text-gray-400 rounded-lg text-xs data-[state=inactive]:hover:text-gray-700 dark:data-[state=inactive]:hover:text-gray-300 data-[state=active]:bg-white dark:data-[state=active]:bg-gray-800 data-[state=active]:text-gray-900 dark:data-[state=active]:text-white h-8 px-4 font-medium transition-colors"
            >
              Oven 1
            </TabsTrigger>
            <TabsTrigger
              value="oven-2"
              className="text-gray-500 dark:text-gray-400 rounded-lg text-xs data-[state=inactive]:hover:text-gray-700 dark:data-[state=inactive]:hover:text-gray-300 data-[state=active]:bg-white dark:data-[state=active]:bg-gray-800 data-[state=active]:text-gray-900 dark:data-[state=active]:text-white h-8 px-4 font-medium transition-colors"
            >
              Oven 2
            </TabsTrigger>
          </TabsList>
        </RawTabs>
      </DialogHeader>
      <div className="flex flex-col gap-4">
        <div className="flex flex-col gap-2">
          <h3 className="font-semibold text-xs text-muted-foreground uppercase tracking-widest">Temperature Summary</h3>
          <div className={`grid gap-2 ${activeTab === "oven-1" ? "grid-cols-3 sm:grid-cols-6" : "grid-cols-2 sm:grid-cols-4 lg:grid-cols-7"}`}>
            {config.zones.map((t) => {
              const valNum = parseFloat(t.val);
              return (
                <div key={t.name} className="rounded-lg bg-white dark:bg-gray-800 p-2.5 border border-border/80 shadow-sm flex flex-col items-center justify-center text-center">
                  <span className="text-xs font-semibold tracking-wide text-black dark:text-white mb-0.5">{t.name}</span>
                  <div className="flex items-baseline gap-0.5">
                    <span className={`text-xl font-bold font-mono ${valNum >= t.limit[0] && valNum <= t.limit[1] ? "text-emerald-500" : "text-destructive"}`}>
                      {t.val}
                    </span>
                    <span className="text-xs font-medium text-black dark:text-white">°C</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
        <div className="bg-black/90 p-2 rounded-lg flex items-center justify-center border border-zinc-800">
          <img
            src={layoutImage}
            alt={`Oven CED ${config.label} Layout Diagram`}
            className="w-full h-auto max-h-[60vh] object-contain rounded"
          />
        </div>
      </div>
    </>
  );
}
