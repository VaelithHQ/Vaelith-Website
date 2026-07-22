import { capabilities } from '@/lib/data/capabilities';
import { CapabilityCard } from './CapabilityCard';

export function CapabilityGrid() {
  return (
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {capabilities.map((capability, i) => (
        <CapabilityCard key={capability.id} capability={capability} index={i} />
      ))}
    </div>
  );
}
