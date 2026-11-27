import { useEffect, useRef, useState } from "react";
import type { Map as LeafletMap, Marker } from "leaflet";
import { locations } from "@/app/koptum-info";

const tileUrl = "https://tile.openstreetmap.org/{z}/{x}/{y}.png";
const mapPadding: [number, number] = [32, 32];

type Props = {
  selected: number;
  onSelect: (gen: number) => void;
};

export default function LocationMap({ selected, onSelect }: Props) {
  const containerRef = useRef<HTMLDivElement>(null);
  const mapRef = useRef<LeafletMap | null>(null);
  const markersRef = useRef<Marker[]>([]);
  const [ready, setReady] = useState(false);
  const [status, setStatus] = useState<"loading" | "ready" | "error">("loading");

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    let disposed = false;
    let resizeObserver: ResizeObserver | undefined;
    const observer = new IntersectionObserver(async ([entry]) => {
      if (!entry.isIntersecting) return;
      observer.disconnect();

      try {
        const L = await import("leaflet");
        if (disposed) return;

        const bounds = L.latLngBounds(locations.map(location => location.coordinates));
        const map = L.map(container, {
          scrollWheelZoom: false,
          dragging: !window.matchMedia("(pointer: coarse)").matches,
          touchZoom: false,
          attributionControl: false,
          zoomControl: false,
          zoomSnap: .25,
        }).fitBounds(bounds, { padding: mapPadding });
        mapRef.current = map;

        L.control.attribution({ prefix: false }).addTo(map);
        L.control.zoom({ zoomInTitle: "Perbesar peta", zoomOutTitle: "Perkecil peta" }).addTo(map);

        let tilesLoaded = false;
        L.tileLayer(tileUrl, {
          attribution: '© <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>',
          maxZoom: 19,
        })
          .on("tileload", () => {
            tilesLoaded = true;
            setStatus("ready");
          })
          .on("load", () => {
            if (!tilesLoaded) setStatus("error");
          })
          .addTo(map);

        markersRef.current = locations.map(({ gen, name, coordinates }) => {
          const marker = L.marker(coordinates, {
            icon: L.divIcon({
              className: "visit-map-pin",
              html: String(gen),
              iconSize: [26, 26],
            }),
          }).addTo(map);
          marker.bindTooltip(name, { direction: "top", offset: [0, -14], className: "visit-map-tooltip" });
          marker.on("click", () => onSelect(gen));

          const pin = marker.getElement();
          pin?.setAttribute("aria-label", name);
          pin?.addEventListener("keydown", event => {
            if (event.key !== " " && event.key !== "Enter") return;
            event.preventDefault();
            onSelect(gen);
          });

          return marker;
        });

        resizeObserver = new ResizeObserver(() => map.invalidateSize({ pan: false }));
        resizeObserver.observe(container);
        setReady(true);
      } catch {
        if (!disposed) setStatus("error");
      }
    });
    observer.observe(container);

    return () => {
      disposed = true;
      observer.disconnect();
      resizeObserver?.disconnect();
      mapRef.current?.remove();
      mapRef.current = null;
      markersRef.current = [];
    };
  }, [onSelect]);

  useEffect(() => {
    const map = mapRef.current;
    if (!ready || !map) return;

    markersRef.current.forEach((marker, index) => {
      const isActive = selected === locations[index].gen;
      marker.getElement()?.setAttribute("aria-pressed", String(isActive));
      marker.setZIndexOffset(isActive ? 1000 : 0);
      if (isActive) {
        map.panInside(marker.getLatLng(), { padding: mapPadding, animate: false });
        marker.openTooltip();
      } else {
        marker.closeTooltip();
      }
    });
  }, [ready, selected]);

  function showAll() {
    mapRef.current?.fitBounds(locations.map(location => location.coordinates), {
      padding: mapPadding,
      animate: false,
    });
  }

  return (
    <div className="visit-map">
      <div className="visit-map-canvas" ref={containerRef} role="region" aria-label="Peta titik ngopi KopTum" />
      {ready && <button className="visit-map-reset" type="button" onClick={showAll}>Lihat semua pin</button>}
      {status !== "ready" && (
        <p className="visit-map-status" role="status">
          {status === "loading" ? "Memuat peta…" : "Peta belum tersedia. Buka lokasi lewat Google Maps."}
        </p>
      )}
    </div>
  );
}
