"use client";

import { useEffect } from "react";
import L from "leaflet";
import "leaflet/dist/leaflet.css";

type LeafletMapProps = {
  latitude: number;
  longitude: number;
  city: string;
};

export default function ApartmentLeafletMap({
  latitude,
  longitude,
  city,
}: LeafletMapProps) {
  useEffect(() => {
    const container = L.DomUtil.get("apartment-map");
    if (container != null) {
      (container as any)._leaflet_id = null;
    }

    const map = L.map("apartment-map", {
      center: [latitude, longitude],
      zoom: 13,
      scrollWheelZoom: false,
    });

    L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
      attribution:
        '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
    }).addTo(map);

    const customIcon = L.divIcon({
      className: "custom-leaflet-marker",
      html: `
        <div style="
          background-color: #0F3040;
          color: white;
          padding: 6px 12px;
          border-radius: 20px;
          font-weight: bold;
          font-size: 12px;
          box-shadow: 0 4px 12px rgba(0,0,0,0.25);
          border: 2px solid #C9956B;
          white-space: nowrap;
        ">
          📍 ${city}
        </div>
      `,
      iconSize: [80, 30],
      iconAnchor: [40, 15],
    });

    L.marker([latitude, longitude], { icon: customIcon }).addTo(map);

    return () => {
      map.remove();
    };
  }, [latitude, longitude, city]);

  return <div id="apartment-map" className="h-[380px] w-full z-0" />;
}