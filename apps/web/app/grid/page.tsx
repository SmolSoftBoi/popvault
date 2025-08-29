'use client';
import ReorderGrid from '@/components/ReorderGrid';

export default function GridPage() {
  return (
    <section className="space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-medium">Your Collection</h2>
      </div>
      <ReorderGrid layoutId="default" />
    </section>
  );
}
