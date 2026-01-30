// Simplified version - just world outline with location markers
export const SimplifiedVectorMaps = ({ className }) => {
  return (
    <div className={className}>
      <style>
        {`
          @keyframes pulse {
            0% {
              r: 8;
              opacity: 0.8;
            }
            50% {
              r: 12;
              opacity: 0.4;
            }
            100% {
              r: 8;
              opacity: 0.8;
            }
          }
          
          @keyframes ripple {
            0% {
              r: 8;
              opacity: 0.6;
            }
            100% {
              r: 20;
              opacity: 0;
            }
          }
          
          .marker-dot {
            animation: pulse 2s ease-in-out infinite;
          }
          
          .marker-ripple {
            animation: ripple 2s ease-out infinite;
          }
          
          .marker-ripple-2 {
            animation: ripple 2s ease-out infinite 0.5s;
          }
          
          .marker-ripple-3 {
            animation: ripple 2s ease-out infinite 1s;
          }
        `}
      </style>
      <svg
        viewBox="0 0 1296 555"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Simplified world map outline - just major landmasses */}
        <g opacity="0.3" stroke="#A99F86" strokeWidth="1" fill="none">
          {/* Asia outline - simplified */}
          <path d="M600,200 L800,150 L900,200 L950,300 L900,400 L750,450 L650,400 L600,300 Z" />
          
          {/* Europe outline - simplified */}
          <path d="M450,180 L550,170 L580,220 L560,280 L480,290 L430,250 Z" />
          
          {/* Americas outline - simplified */}
          <path d="M200,150 L280,140 L320,200 L310,350 L280,420 L220,450 L180,380 L170,250 Z" />
          
          {/* Africa outline - simplified */}
          <path d="M480,300 L540,290 L580,350 L560,450 L500,480 L450,420 L440,350 Z" />
          
          {/* Australia outline - simplified */}
          <path d="M850,420 L920,410 L950,450 L930,490 L870,500 L820,470 Z" />
        </g>
        
        {/* Location markers with pulsing animation - 3 dots */}
        <g>
          {/* Marker 1 - Indonesia */}
          <circle cx="800" cy="350" r="8" fill="none" stroke="#5A8F7B" strokeWidth="2" className="marker-ripple" />
          <circle cx="800" cy="350" r="8" fill="none" stroke="#5A8F7B" strokeWidth="2" className="marker-ripple-2" />
          <circle cx="800" cy="350" r="8" fill="none" stroke="#5A8F7B" strokeWidth="1" className="marker-ripple-3" />
          <circle cx="800" cy="350" r="8" fill="#5A8F7B" className="marker-dot" />
          
          {/* Marker 2 - Another Asia location */}
          <circle cx="750" cy="280" r="8" fill="none" stroke="#5A8F7B" strokeWidth="2" className="marker-ripple" />
          <circle cx="750" cy="280" r="8" fill="none" stroke="#5A8F7B" strokeWidth="2" className="marker-ripple-2" />
          <circle cx="750" cy="280" r="8" fill="none" stroke="#5A8F7B" strokeWidth="1" className="marker-ripple-3" />
          <circle cx="750" cy="280" r="8" fill="#5A8F7B" className="marker-dot" />
          
          {/* Marker 3 - Third location */}
          <circle cx="650" cy="320" r="8" fill="none" stroke="#5A8F7B" strokeWidth="2" className="marker-ripple" />
          <circle cx="650" cy="320" r="8" fill="none" stroke="#5A8F7B" strokeWidth="2" className="marker-ripple-2" />
          <circle cx="650" cy="320" r="8" fill="none" stroke="#5A8F7B" strokeWidth="1" className="marker-ripple-3" />
          <circle cx="650" cy="320" r="8" fill="#5A8F7B" className="marker-dot" />
        </g>
      </svg>
    </div>
  );
};
