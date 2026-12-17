
import "leaflet/dist/leaflet.css";
import type { Employee } from "./types";
import { MarkerMaker } from "./markerMaker";
// Fix default Leaflet marker icons in Vite/Webpack
type markerProps={
  employees: Array<Employee>
}
        export function Markers({employees}: markerProps){
        return (<>{employees.map((employee) => (
          <MarkerMaker employee={employee}/>
        ))}
        </>
    )}
    export default Markers;