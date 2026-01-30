import { VectorMaps } from './vectormaps';

// Indonesian map with animated location markers
export const IndonesiaMapWithMarkers = ({ className, markers = [] }) => {
  // Default markers if none provided (you can customize these coordinates
  
  return (
    <div className={className} style={{ position: 'relative' }}>
      <div className="map-container flex justify-center items-center">
        {/* Indonesian base map */}
        <VectorMaps />
      </div>
    </div>
  );
};
