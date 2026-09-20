import { site } from "@/lib/site";

type StoreMapProps = {
  className?: string;
};

export function StoreMap({ className }: StoreMapProps) {
  return (
    <div className={className}>
      <iframe
        title={`${site.name} location — ${site.address}`}
        src={site.mapsEmbedSrc}
        className="h-full min-h-[320px] w-full border-0"
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
        allowFullScreen
      />
    </div>
  );
}
