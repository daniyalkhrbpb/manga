// app/_components/ui/SectionHeader.tsx
export function SectionHeader({ title, moreHref }: { title: string; moreHref:string }) {
  return (
    <div className="flex justify-between items-center mb-3">
      <div className="flex items-center gap-2">
        <div className="w-1 h-4 bg-dm5-red rounded"></div>
        <h2 className="font-bold text-section-title text-dm5-text-primary">{title}</h2>
      </div>
      <a href={moreHref} className="text-xs text-dm5-text-secondary">更多 &gt;</a>
    </div>
  );
}