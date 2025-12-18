import React from 'react';
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import L from 'leaflet';
import { useIssues } from '../../context/IssueContext';
import { MapPin, Info, Clock, AlertTriangle } from 'lucide-react';

// Fix for default marker icon
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
    iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png',
    iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
    shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
});

const IssueMap = () => {
    const { issues } = useIssues();

    // Default center - could be calculated based on issues
    const defaultCenter = [51.505, -0.09];

    return (
        <div className="issue-map-large">
            <MapContainer
                center={defaultCenter}
                zoom={13}
                className="h-full w-full"
            >
                <TileLayer
                    attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                    url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                />
                {issues.filter(issue => issue.location).map((issue) => (
                    <Marker
                        key={issue.id}
                        position={[issue.location.lat, issue.location.lng]}
                    >
                        <Popup>
                            <div className="map-popup-content">
                                {issue.image && (
                                    <img src={issue.image} alt={issue.title} className="map-popup-img" />
                                )}
                                <div className="map-popup-title">{issue.title}</div>
                                <div className="map-popup-desc">{issue.category} • CPI: {issue.cpi.toFixed(1)}</div>
                                <div className={`badge status-${issue.status.toLowerCase().replace(' ', '-')}`}>
                                    {issue.status}
                                </div>
                            </div>
                        </Popup>
                    </Marker>
                ))}
            </MapContainer>
        </div>
    );
};

export default IssueMap;
