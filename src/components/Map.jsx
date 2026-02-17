import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import { divIcon } from 'leaflet';
import { useState } from 'react';

// Custom Pulse Icon for Earthquakes
const createPulseIcon = (magnitude) => {
    const size = Math.max(20, magnitude * 5);
    const color = magnitude >= 6 ? '#ef4444' : magnitude >= 4 ? '#f97316' : '#22c55e'; // Red, Orange, Green

    return divIcon({
        className: 'custom-div-icon',
        html: `<div style="background-color: ${color}; width: ${size}px; height: ${size}px;" class="marker-pin"></div><div style="background-color: ${color}; width: ${size}px; height: ${size}px;" class="pulse-ring"></div>`,
        iconSize: [size, size],
        iconAnchor: [size / 2, size / 2],
        popupAnchor: [0, -size / 2]
    });
};

export default function Map({ missions = [], onDispatch }) {
    const [position, setPosition] = useState([20, 0]);

    return (
        <div className="absolute inset-0 z-0 h-screen w-screen bg-slate-900">
            <MapContainer
                center={position}
                zoom={2}
                scrollWheelZoom={true}
                className="h-full w-full"
                zoomControl={false}
            >
                <TileLayer
                    attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors &copy; <a href="https://carto.com/attributions">CARTO</a>'
                    url="https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png"
                />

                {missions.map((mission) => (
                    <Marker
                        key={mission.id}
                        position={[mission.lat, mission.lng]}
                        icon={createPulseIcon(mission.magnitude)}
                    >
                        <Popup className="custom-popup">
                            <div className="bg-slate-900 text-white p-2 border border-slate-700 rounded shadow-lg min-w-[200px]">
                                <h3 className="font-bold text-lg text-green-500">{mission.place}</h3>
                                <p className="text-sm text-gray-300">Mag: {mission.magnitude} | Depth: {mission.depth}km</p>
                                <p className="text-xs text-gray-400 mt-1 italic">{new Date(mission.time.seconds * 1000).toLocaleString()}</p>
                                <div className="my-2 border-t border-slate-700 pt-1 text-xs text-gray-400">
                                    {mission.description}
                                </div>
                                <button
                                    onClick={() => onDispatch(mission)}
                                    className="mt-2 w-full bg-green-600 hover:bg-green-700 text-white text-xs font-bold py-2 px-2 rounded uppercase tracking-wider transition-colors"
                                >
                                    Dispatch Rescue Team (100 CR)
                                </button>
                            </div>
                        </Popup>
                    </Marker>
                ))}
            </MapContainer>
        </div>
    );
}
