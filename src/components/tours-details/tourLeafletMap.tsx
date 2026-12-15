"use client";

import { useEffect } from "react";
import L from "leaflet";
import "leaflet/dist/leaflet.css";

type CarsLeafletMapProps = {
  latitude: number;
  longitude: number;
  title?: string;
};

export default function CarsLeafletMap({
  latitude,
  longitude,
  title = "Point de livraison",
}: CarsLeafletMapProps) {
  useEffect(() => {
    // Correct standard Leaflet icon path resolution in Next.js
    const customIcon = L.divIcon({
      className: "custom-car-marker",
      html: `
        <div style="
          background-color: #0F3040;
          border: 2px solid #C9956B;
          width: 36px;
          height: 36px;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          box-shadow: 0 4px 10px rgba(0,0,0,0.3);
        ">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#FFFFFF" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <path d="M19 17h2c.6 0 1-.4 1-1v-3c0-.9-.7-1.7-1.5-1.9C18.7 10.6 16 10 16 10s-1.3-1.4-2.2-2.3c-.5-.4-1.1-.7-1.8-.7H5c-.6 0-1.1.4-1.4.9l-1.5 2.8C1.4 11.2 1 12.1 1 13v3c0 .6.4 1 1 1h2"/>
            <circle cx="7" cy="17" r="2"/>
            <circle cx="17" cy="17" r="2"/>
          </svg>
        </div>
      `,
      iconSize: [36, 36],
      iconAnchor: [18, 18],
    });

    const map = L.map("car-map", {
      center: [latitude, longitude],
      zoom: 13,
      zoomControl: false,
    });

    L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
      attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>',
    }).addTo(map);

    L.marker([latitude, longitude], { icon: customIcon })
      .addTo(map)
      .bindPopup(`<b style="color: #0F3040">${title}</b>`)
      .openPopup();

    return () => {
      map.remove();
    };
  }, [latitude, longitude, title]);

  return (
    <div className="overflow-hidden rounded-3xl border border-[#ECE7DE] shadow-sm">
      <div id="car-map" className="h-[350px] w-full z-0" />
    </div>
  );
}