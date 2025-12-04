import { APIProvider, Map } from "@vis.gl/react-google-maps";

const GoogleMap = () => (
  <div>
    <APIProvider
      apiKey=""
      onLoad={() => console.log("Maps API has loaded.")}
    >
      <h1>Hello, world!</h1>

      <Map
        defaultZoom={13}
        defaultCenter={{ lat: -33.860664, lng: 151.208138 }}
        onCameraChanged={(state) => {
          console.log("camera changed:", state.center, "zoom:", state.zoom);
        }}
        style={{ width: "600px", height: "400px" }}
      />
    </APIProvider>
  </div>
);

export default GoogleMap;
