import React, { useRef, useEffect } from 'react';
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import { Task } from '../../types';
import { DollarSign, Clock, MapPin } from 'lucide-react';
import 'leaflet/dist/leaflet.css';

// Fix for leaflet icons in React
import L from 'leaflet';
delete (L.Icon.Default.prototype as any)._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png',
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
});

interface TaskMapProps {
  tasks: Task[];
  center?: { lat: number; lng: number };
  zoom?: number;
  onTaskSelect?: (task: Task) => void;
}

const TaskMap: React.FC<TaskMapProps> = ({ 
  tasks, 
  center = { lat: 40.7128, lng: -74.0060 }, 
  zoom = 13,
  onTaskSelect 
}) => {
  const mapRef = useRef<any>(null);

  useEffect(() => {
    // Ensure map resizes properly
    if (mapRef.current) {
      const map = mapRef.current;
      setTimeout(() => {
        map.invalidateSize();
      }, 100);
    }
  }, []);

  const getMarkerColor = (status: string) => {
    switch (status) {
      case 'open': return '#10b981'; // green
      case 'accepted': return '#3b82f6'; // blue
      case 'completed': return '#8b5cf6'; // purple
      case 'approved': return '#6b7280'; // gray
      default: return '#ef4444'; // red
    }
  };

  const createCustomIcon = (status: string) => {
    const color = getMarkerColor(status);
    return L.divIcon({
      className: 'custom-div-icon',
      html: `<div style="background-color: ${color}; width: 24px; height: 24px; border-radius: 50%; border: 3px solid white; box-shadow: 0 1px 3px rgba(0,0,0,0.3);"></div>`,
      iconSize: [24, 24],
      iconAnchor: [12, 12]
    });
  };

  return (
    <div className="h-96 w-full rounded-lg overflow-hidden">
      <MapContainer
        center={[center.lat, center.lng]}
        zoom={zoom}
        style={{ height: '100%', width: '100%' }}
        ref={mapRef}
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        
        {tasks
          .filter(task => task.coordinates)
          .map((task) => (
            <Marker
              key={task.id}
              position={[task.coordinates!.lat, task.coordinates!.lng]}
              icon={createCustomIcon(task.status)}
              eventHandlers={{
                click: () => onTaskSelect?.(task)
              }}
            >
              <Popup>
                <div className="min-w-64">
                  <h3 className="font-semibold text-gray-900 mb-2">{task.title}</h3>
                  <p className="text-sm text-gray-600 mb-3">{task.description}</p>
                  
                  <div className="space-y-1 text-sm">
                    <div className="flex items-center text-gray-600">
                      <MapPin size={14} className="mr-1" />
                      {task.location}
                    </div>
                    <div className="flex items-center text-gray-600">
                      <DollarSign size={14} className="mr-1" />
                      ${task.pay}
                    </div>
                    <div className="flex items-center text-gray-600">
                      <Clock size={14} className="mr-1" />
                      {task.estimatedTime} min
                    </div>
                  </div>
                  
                  <div className="mt-2">
                    <span className={`inline-block px-2 py-1 rounded-full text-xs font-medium ${
                      task.status === 'open' ? 'bg-green-100 text-green-800' :
                      task.status === 'accepted' ? 'bg-blue-100 text-blue-800' :
                      task.status === 'completed' ? 'bg-purple-100 text-purple-800' :
                      'bg-gray-100 text-gray-800'
                    }`}>
                      {task.status.charAt(0).toUpperCase() + task.status.slice(1)}
                    </span>
                  </div>
                </div>
              </Popup>
            </Marker>
          ))}
      </MapContainer>
    </div>
  );
};

export default TaskMap;
