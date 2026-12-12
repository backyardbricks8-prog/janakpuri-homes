'use client';

import { useEffect, useState } from 'react';
import {
  APIProvider,
  AdvancedMarker,
  InfoWindow,
  Map as GoogleMap,
  Pin,
  useAdvancedMarkerRef,
} from '@vis.gl/react-google-maps';
import { ArrowUpRight, MapPin } from 'lucide-react';
import { SITE_CONFIG } from '@/lib/site-config';

function OfficeMarkerWithInfo() {
  const [infoOpen, setInfoOpen] = useState(true);
  const [markerRef, marker] = useAdvancedMarkerRef();

  return (
    <>
      <AdvancedMarker
        ref={markerRef}
        position={SITE_CONFIG.coordinates}
        onClick={() => setInfoOpen((prev) => !prev)}
        title="Janakpuri Homes — C5-B/13A, Street Number 3a, Janakpuri"
      >
        <Pin
          background="#111111"
          borderColor="#C6A77B"
          glyphColor="#C6A77B"
          scale={1.25}
        />
      </AdvancedMarker>

      {infoOpen && marker && (
        <InfoWindow
          anchor={marker}
          maxWidth={280}
          onCloseClick={() => setInfoOpen(false)}
        >
          <div className="p-1 space-y-1.5 text-[#111111]">
            <p className="font-semibold text-sm">{SITE_CONFIG.brandName}</p>
            <p className="text-xs text-neutral-700 leading-snug">{SITE_CONFIG.address}</p>
            <p className="text-xs font-medium text-neutral-900 tabular-nums">
              {SITE_CONFIG.phoneDisplay}
            </p>
            <a
              href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
                SITE_CONFIG.address
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-xs font-medium underline text-neutral-900 pt-1"
            >
              Open in Google Maps
              <ArrowUpRight className="w-3 h-3" />
            </a>
          </div>
        </InfoWindow>
      )}
    </>
  );
}

export function JanakpuriOfficeMap({ apiKey }: { apiKey: string }) {
  const [quotaFallback, setQuotaFallback] = useState(false);

  useEffect(() => {
    const onQuota = () => setQuotaFallback(true);
    window.addEventListener('gmp-quota-exceeded', onQuota);
    return () => window.removeEventListener('gmp-quota-exceeded', onQuota);
  }, []);

  const externalDirectionsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    SITE_CONFIG.address
  )}`;

  if (!apiKey || quotaFallback) {
    return (
      <div className="h-[420px] lg:h-[480px] w-full bg-[#181818] text-[#F5F2EC] border border-[#111111]/15 flex flex-col items-center justify-center p-8 text-center space-y-4">
        <MapPin className="w-8 h-8 text-[#C6A77B]" strokeWidth={1.5} />
        <div className="space-y-1.5 max-w-md">
          <p className="font-serif text-2xl text-[#FFFFFF]">{SITE_CONFIG.brandName}</p>
          <p className="text-sm text-[#F5F2EC]/75">{SITE_CONFIG.address}</p>
        </div>
        <a
          href={externalDirectionsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 px-5 py-2.5 text-xs tracking-[0.1em] uppercase font-medium bg-[#C6A77B] text-[#111111] hover:bg-[#D5B88D] transition-colors"
        >
          View Directions in Google Maps
          <ArrowUpRight className="w-4 h-4" />
        </a>
      </div>
    );
  }

  return (
    <div className="space-y-3">
      <div className="h-[420px] lg:h-[480px] w-full overflow-hidden border border-[#111111]/15 bg-[#EAE4D8]">
        <APIProvider apiKey={apiKey} libraries={['marker']} region="IN" language="en">
          <GoogleMap
            mapId="DEMO_MAP_ID"
            defaultCenter={SITE_CONFIG.coordinates}
            defaultZoom={15}
            gestureHandling="greedy"
            disableDefaultUI={false}
            internalUsageAttributionIds={['gmp_mcp_codeassist_v1_aistudio']}
            style={{ width: '100%', height: '100%' }}
          >
            <OfficeMarkerWithInfo />
          </GoogleMap>
        </APIProvider>
      </div>
      <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#111111]/65">
        <span>{SITE_CONFIG.address}</span>
        <a
          href={externalDirectionsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1 underline text-[#111111] hover:text-[#A6885E]"
        >
          Get Directions
          <ArrowUpRight className="w-3.5 h-3.5" />
        </a>
      </div>
    </div>
  );
}
