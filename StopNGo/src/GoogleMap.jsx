import { APIProvider, Map, Marker, InfoWindow } from "@vis.gl/react-google-maps";
import { useState } from "react";

const locations = [
  {lat: 40.7128, lng: -80.0000, title: "StopNGo West Chester"}
]

const GoogleMap = () => {
  const [selected, setSelected] = useState(null);
  <div>
    <APIProvider
      apiKey=""
      onLoad={() => console.log("Maps API has loaded.")}
    >
      <h1>Hello, world!</h1>

      <Map
        defaultZoom={13}
        defaultCenter={{ lat: 39.3336346, lng: -84.4498736 }}
        onCameraChanged={(state) => {
          console.log("camera changed:", state.center, "zoom:", state.zoom);
        }}
        style={{ width: "600px", height: "400px" }}

        >

        {locations.map((location, index) => (
          <Marker 
          key = {index}
          position={{lat: location.lat, lng: location.lng}}
          title={location.title}
          onClick={setSelected(location)}
          />
        ))}
        {(setSelected && 
          <InfoWindow 
          position={{lat: 0, lng: 0}}
          onCloseClik={setSelected(null)}>
            The content of the info window is here.
          </InfoWindow>
        )}
        
      
        

    </Map>
    </APIProvider>
  </div>
};

export default GoogleMap;
