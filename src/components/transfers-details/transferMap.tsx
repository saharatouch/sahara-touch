// carsMap.tsx
"use client";

import dynamic from "next/dynamic";

const CarsLeafletMap = dynamic(() => import("./carsLeafletMap"), {
  ssr: false,
  loading: () => (
    <div className="h-[350px] w-full animate-pulse rounded-3xl bg-[#F8F6F3]" />
  ),
});

export default function CarsMap(props: any) {
  return <CarsLeafletMap {...props} />;
}