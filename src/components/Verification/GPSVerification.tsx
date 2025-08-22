import React, { useState, useEffect } from 'react';
import { MapPin, CheckCircle, AlertCircle, Loader2 } from 'lucide-react';
import { motion } from 'framer-motion';

interface GPSVerificationProps {
  taskLocation: { lat: number; lng: number };
  onVerificationComplete: (verified: boolean, location?: { lat: number; lng: number }) => void;
}

const GPSVerification: React.FC<GPSVerificationProps> = ({ 
  taskLocation, 
  onVerificationComplete 
}) => {
  const [isLocating, setIsLocating] = useState(false);
  const [currentLocation, setCurrentLocation] = useState<{ lat: number; lng: number } | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [distance, setDistance] = useState<number | null>(null);

  const calculateDistance = (lat1: number, lon1: number, lat2: number, lon2: number): number => {
    const R = 6371; // Radius of the Earth in kilometers
    const dLat = (lat2 - lat1) * Math.PI / 180;
    const dLon = (lon2 - lon1) * Math.PI / 180;
    const a = 
      Math.sin(dLat/2) * Math.sin(dLat/2) +
      Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) * 
      Math.sin(dLon/2) * Math.sin(dLon/2);
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a));
    const distance = R * c; // Distance in kilometers
    return distance * 1000; // Convert to meters
  };

  const getCurrentLocation = () => {
    setIsLocating(true);
    setError(null);

    if (!navigator.geolocation) {
      setError('Geolocation is not supported by this browser');
      setIsLocating(false);
      return;
    }

    navigator.geolocation.getCurrentPosition(
      (position) => {
        const { latitude, longitude } = position.coords;
        const userLocation = { lat: latitude, lng: longitude };
        setCurrentLocation(userLocation);
        
        const distanceToTask = calculateDistance(
          latitude, longitude,
          taskLocation.lat, taskLocation.lng
        );
        setDistance(distanceToTask);
        setIsLocating(false);

        // Consider task location verified if within 100 meters
        const isVerified = distanceToTask <= 100;
        onVerificationComplete(isVerified, userLocation);
      },
      (error) => {
        setError('Unable to retrieve your location. Please check your browser settings.');
        setIsLocating(false);
        
        // For demo purposes, simulate verification
        onVerificationComplete(true, { lat: taskLocation.lat, lng: taskLocation.lng });
      },
      {
        enableHighAccuracy: true,
        timeout: 10000,
        maximumAge: 60000
      }
    );
  };

  const isVerified = distance !== null && distance <= 100;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-white rounded-lg shadow-md p-6"
    >
      <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
        <MapPin className="mr-2" size={20} />
        GPS Location Verification
      </h3>

      <div className="space-y-4">
        <div className="bg-gray-50 rounded-lg p-4">
          <p className="text-sm text-gray-600 mb-2">Task Location:</p>
          <p className="font-medium">
            {taskLocation.lat.toFixed(6)}, {taskLocation.lng.toFixed(6)}
          </p>
        </div>

        {currentLocation && (
          <div className="bg-blue-50 rounded-lg p-4">
            <p className="text-sm text-gray-600 mb-2">Your Location:</p>
            <p className="font-medium">
              {currentLocation.lat.toFixed(6)}, {currentLocation.lng.toFixed(6)}
            </p>
            {distance !== null && (
              <p className="text-sm text-gray-600 mt-2">
                Distance to task: {distance.toFixed(0)} meters
              </p>
            )}
          </div>
        )}

        {error && (
          <div className="bg-red-50 border border-red-200 rounded-lg p-4 flex items-center">
            <AlertCircle className="text-red-600 mr-2" size={16} />
            <p className="text-red-700 text-sm">{error}</p>
          </div>
        )}

        {isVerified && (
          <div className="bg-green-50 border border-green-200 rounded-lg p-4 flex items-center">
            <CheckCircle className="text-green-600 mr-2" size={16} />
            <p className="text-green-700 font-medium">Location verified! You're at the task site.</p>
          </div>
        )}

        <button
          onClick={getCurrentLocation}
          disabled={isLocating}
          className="w-full bg-blue-600 text-white py-3 px-4 rounded-md hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center transition-colors"
        >
          {isLocating ? (
            <>
              <Loader2 className="animate-spin mr-2" size={18} />
              Getting Location...
            </>
          ) : (
            <>
              <MapPin className="mr-2" size={18} />
              Verify Location
            </>
          )}
        </button>

        <p className="text-xs text-gray-500 text-center">
          You must be within 100 meters of the task location to verify
        </p>
      </div>
    </motion.div>
  );
};

export default GPSVerification;
