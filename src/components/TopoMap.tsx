/** The summit sits behind the monogram showcase of the home hero. */
export const HERO_MAP = { width: 1440, height: 860, peak: [0.72, 0.5] as [number, number] };

export function TopoMap() {
  return (
    <div aria-hidden="true" className="absolute inset-0">
      <div className="topo-mask absolute inset-0" />
      {/* Warm amber and petrol glows, as in the charter hero. */}
      <div className="pointer-events-none absolute -top-24 right-1/4 size-[460px] rounded-full bg-road/10 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-24 -left-24 size-[460px] rounded-full bg-contour/25 blur-3xl" />
    </div>
  );
}

/** Charter radar marker: GPS position, gold ring, pulsing dot. */
export function RadarBadge({ lat, lng, place }: { lat: number; lng: number; place: string }) {
  return (
    <span className="inline-flex items-center gap-3 font-mono text-xs text-muted-foreground">
      <span className="text-right leading-tight tabular-nums">
        <span className="block font-medium text-foreground">{lat.toFixed(4)}° N</span>
        {lng.toFixed(4)}° E, {place}
      </span>
      <span aria-hidden="true" className="h-px w-3.5 bg-road" />
      <span aria-hidden="true" className="inline-flex size-[34px] items-center justify-center rounded-full border-[1.5px] border-road">
        <span className="radar-dot size-[9px] rounded-full bg-road" />
      </span>
    </span>
  );
}
