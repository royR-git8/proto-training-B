import { useFetchCities } from "./fetchUtils";
import type { Employee } from "./types";
import { Marker, Popup } from "react-leaflet";
type markerprops = {
  employee: Employee;
};
export function MarkerMaker({ employee }: markerprops) {
  const { position, error, isLoading } = useFetchCities(
    employee.city,
    employee.country,
  );

  if (isLoading || !position) return null;

  if (error) {
    console.error(error);
    return null;
  }
  return (
    <Marker
      key={employee.name}
      position={position}
      title={employee.city}
      alt={employee.city}
      riseOnHover={true}
    >
      <Popup>
        <div>
          <h3>{employee.name}'s info:</h3>
          <ul>
            <li>Name: {employee.name}</li>
            <li>Country: {employee.country}</li>
            <li>Age: {employee.age}</li>
            <li>
              Photo:
              <img src={employee.img} alt={employee.name} />
            </li>
          </ul>
        </div>
      </Popup>
    </Marker>
  );
}
