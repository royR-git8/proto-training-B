import L from "leaflet";

import "leaflet/dist/leaflet.css";

import markerIcon2x from "leaflet/dist/images/marker-icon-2x.png";
import markerIcon from "leaflet/dist/images/marker-icon.png";
import markerShadow from "leaflet/dist/images/marker-shadow.png";
import IsraelMap from "./israelMap";
import { fetchEmployeesForMapPage } from "./fetchUtils";

delete (L.Icon.Default.prototype as any)._getIconUrl;

L.Icon.Default.mergeOptions({
  iconRetinaUrl: markerIcon2x,
  iconUrl: markerIcon,
  shadowUrl: markerShadow,
});

function MapPage() {
  const { employees } = fetchEmployeesForMapPage();
  if (Array.isArray(employees))
    return (
      <div className="map-wrapper">
        <IsraelMap markerEmployees={employees} />
      </div>
    );
  return (
    <div>
      error loading map and fetching employees and markers please try again
    </div>
  );
}

export default MapPage;
