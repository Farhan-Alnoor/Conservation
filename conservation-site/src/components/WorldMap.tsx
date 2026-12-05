"use client";

import {
  ComposableMap,
  Geographies,
  Geography,
} from "react-simple-maps";

const geoUrl =
  "https://cdn.jsdelivr.net/npm/world-atlas@2/countries-110m.json";



type WorldMapProps ={
    countries : String[]
}

export default function WorldMap(
    {countries}: WorldMapProps
) {
  return (
    <ComposableMap
      projection="geoEqualEarth"
      width={800}
      height={450}
    >
      <Geographies geography={geoUrl}>
        {({ geographies }) =>
          geographies.map((geo) => {
            const countryCode = geo.id;
            
            const color = typeof(countryCode) === "string"?
                ( countries.includes(countryCode) ? "#22c55e" : "#e5e7eb"):"#e5e7eb"

            return (
              <Geography
                key={geo.rsmKey}
                geography={geo}
                fill={color}
                stroke="#ffffff"
                strokeWidth={0.5}
                className="outline-none "
              />
            );
          })
        }
      </Geographies>
    </ComposableMap>
  );
}