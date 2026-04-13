import React, { useRef, useMemo, useState } from "react";
import { Autocomplete, useLoadScript } from "@react-google-maps/api";

const CityAutocomplete = ({ value, onChange, placeholder }) => {
  const autocompleteRef = useRef(null);
  const [loadError, setLoadError] = useState(false);

  const libraries = useMemo(() => ["places"], []);

  const { isLoaded } = useLoadScript({
    googleMapsApiKey: "AIzaSyB53zi18PtGIQj6yFCd2E_TQs0eKvcs_Vg",
    libraries,
  });

  const onPlaceChanged = () => {
    if (!autocompleteRef.current) return;

    const place = autocompleteRef.current.getPlace();
    if (place && place.formatted_address) {
      // Return just the city name for simplicity
      const cityName = place.name || place.formatted_address.split(',')[0];
      onChange(cityName);
    }
  };

  // Fallback input when Google Maps fails to load
  if (loadError || !isLoaded) {
    return (
      <input
        type="text"
        value={value || ''}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="input-field"
      />
    );
  }

  return (
    <Autocomplete
      onLoad={(ref) => (autocompleteRef.current = ref)}
      onPlaceChanged={onPlaceChanged}
      options={{
        types: ["(cities)"],
        componentRestrictions: { country: "in" }
      }}
      onError={() => setLoadError(true)}
    >
      <input
        type="text"
        value={value || ''}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="input-field"
      />
    </Autocomplete>
  );
};

export default CityAutocomplete;