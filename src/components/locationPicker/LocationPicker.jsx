import React, { useState, useEffect, useRef } from 'react';

const LocationPicker = ({ onLocationSelect, onClose }) => {
  const mapRef = useRef(null);
  const [map, setMap] = useState(null);
  const [marker, setMarker] = useState(null);
  const [selectedLocation, setSelectedLocation] = useState(null);

  useEffect(() => {
    if (!window.google) {
      console.error('Google Maps JavaScript API not loaded.');
      return;
    }
    const initialPosition = { lat: 6.5244, lng: 3.3792 }; // Default to Lagos, Nigeria
    const mapInstance = new window.google.maps.Map(mapRef.current, {
      center: initialPosition,
      zoom: 10,
    });
    setMap(mapInstance);

    const markerInstance = new window.google.maps.Marker({
      position: initialPosition,
      map: mapInstance,
      draggable: true,
    });
    setMarker(markerInstance);

    markerInstance.addListener('dragend', () => {
      const pos = markerInstance.getPosition();
      setSelectedLocation({ lat: pos.lat(), lng: pos.lng() });
    });

    mapInstance.addListener('click', (e) => {
      markerInstance.setPosition(e.latLng);
      setSelectedLocation({ lat: e.latLng.lat(), lng: e.latLng.lng() });
    });

    // Initial location select
    setSelectedLocation(initialPosition);

    return () => {
      // Cleanup listeners if needed
    };
  }, []);

  const handleClose = () => {
    if (selectedLocation) {
      onLocationSelect(selectedLocation);
    }
    onClose();
  };

  return (
    <div className="location-picker-overlay">
      <div className="location-picker-container">
        <div ref={mapRef} style={{ width: '100%', height: '400px' }} />
        <button onClick={handleClose} className="close-picker-btn">Close</button>
      </div>
    </div>
  );
};

export default LocationPicker;
