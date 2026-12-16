import React from 'react';
import Svg, { Path, Rect, Circle, Polyline, Line } from 'react-native-svg';

interface IconProps {
  size?: number;
  color?: string;
  strokeWidth?: number;
}

export function EmpireLogoIcon({ size = 26, color = '#FFFFFF' }: IconProps) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <Line x1="4" y1="9" x2="20" y2="9" stroke={color} strokeWidth="2.3" strokeLinecap="round" />
      <Line x1="4" y1="15" x2="20" y2="15" stroke={color} strokeWidth="2.3" strokeLinecap="round" />
      <Line x1="9.5" y1="4" x2="8.5" y2="20" stroke={color} strokeWidth="2.3" strokeLinecap="round" />
      <Line x1="15.5" y1="4" x2="14.5" y2="20" stroke={color} strokeWidth="2.3" strokeLinecap="round" />
    </Svg>
  );
}

export function HomeIcon({ size = 22, color = '#5B6572', strokeWidth = 1.9 }: IconProps) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <Path
        d="M3.5 10.5L12 3.5L20.5 10.5V19.5C20.5 20.05 20.05 20.5 19.5 20.5H15V14.5H9V20.5H4.5C3.95 20.5 3.5 20.05 3.5 19.5V10.5Z"
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinejoin="round"
        strokeLinecap="round"
      />
    </Svg>
  );
}

export function PartiesIcon({ size = 22, color = '#5B6572', strokeWidth = 1.9 }: IconProps) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <Circle cx="9" cy="8.5" r="3.2" stroke={color} strokeWidth={strokeWidth} />
      <Path
        d="M3.5 19.5C3.5 16.5 5.9 14.5 9 14.5C12.1 14.5 14.5 16.5 14.5 19.5"
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
      />
      <Path
        d="M16 6.3C17.4 6.6 18.4 7.7 18.4 9.1C18.4 10.5 17.4 11.6 16 11.9"
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
      />
      <Path
        d="M16.5 14.7C18.6 15.2 20.2 16.9 20.2 19.2"
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
      />
    </Svg>
  );
}

export function ReportsIcon({ size = 22, color = '#5B6572', strokeWidth = 1.9 }: IconProps) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <Line x1="4" y1="19.5" x2="20" y2="19.5" stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" />
      <Line x1="7.5" y1="19.5" x2="7.5" y2="12" stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" />
      <Line x1="12" y1="19.5" x2="12" y2="6" stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" />
      <Line x1="16.5" y1="19.5" x2="16.5" y2="10" stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" />
    </Svg>
  );
}

export function ShieldCheckIcon({ size = 22, color = '#5B6572', strokeWidth = 1.9 }: IconProps) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <Path
        d="M12 3.5L5 6.2V11.8C5 16.1 7.9 19.4 12 20.8C16.1 19.4 19 16.1 19 11.8V6.2L12 3.5Z"
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinejoin="round"
      />
      <Polyline
        points="8.8 12.2 11 14.4 15.4 9.8"
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </Svg>
  );
}

export function SettingsIcon({ size = 22, color = '#5B6572', strokeWidth = 1.9 }: IconProps) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <Line x1="4" y1="7.5" x2="20" y2="7.5" stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" />
      <Line x1="4" y1="16.5" x2="20" y2="16.5" stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" />
      <Line x1="4" y1="12" x2="20" y2="12" stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" />
      <Circle cx="9" cy="7.5" r="2" fill="#FFFFFF" stroke={color} strokeWidth={strokeWidth} />
      <Circle cx="15" cy="12" r="2" fill="#FFFFFF" stroke={color} strokeWidth={strokeWidth} />
      <Circle cx="10" cy="16.5" r="2" fill="#FFFFFF" stroke={color} strokeWidth={strokeWidth} />
    </Svg>
  );
}

export function BillIcon({ size = 22, color = '#5B6572', strokeWidth = 1.9 }: IconProps) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <Path
        d="M6.5 3.5H14.5L18.5 7.5V19.5C18.5 20.05 18.05 20.5 17.5 20.5H6.5C5.95 20.5 5.5 20.05 5.5 19.5V4.5C5.5 3.95 5.95 3.5 6.5 3.5Z"
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinejoin="round"
      />
      <Line x1="9" y1="11" x2="15" y2="11" stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" />
      <Line x1="9" y1="14.5" x2="15" y2="14.5" stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" />
      <Line x1="9" y1="17.5" x2="12.5" y2="17.5" stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" />
    </Svg>
  );
}

export function LedgerIcon({ size = 22, color = '#5B6572', strokeWidth = 1.9 }: IconProps) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <Rect
        x="5"
        y="3.5"
        width="14"
        height="17"
        rx="2"
        stroke={color}
        strokeWidth={strokeWidth}
      />
      <Line x1="8.5" y1="8.5" x2="15.5" y2="8.5" stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" />
      <Line x1="8.5" y1="12.5" x2="15.5" y2="12.5" stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" />
      <Line x1="8.5" y1="16.2" x2="12.5" y2="16.2" stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" />
    </Svg>
  );
}

export function StockBoxIcon({ size = 22, color = '#5B6572', strokeWidth = 1.9 }: IconProps) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <Path
        d="M12 3.2L19.5 7.4V16.6L12 20.8L4.5 16.6V7.4L12 3.2Z"
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinejoin="round"
      />
      <Path
        d="M4.5 7.4L12 11.6L19.5 7.4"
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinejoin="round"
      />
      <Line x1="12" y1="11.6" x2="12" y2="20.8" stroke={color} strokeWidth={strokeWidth} />
    </Svg>
  );
}

export function TruckIcon({ size = 22, color = '#5B6572', strokeWidth = 1.9 }: IconProps) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <Rect x="3" y="6.5" width="11" height="9.5" rx="1.2" stroke={color} strokeWidth={strokeWidth} />
      <Path
        d="M14 9.5H18L21 13V16H14V9.5Z"
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinejoin="round"
      />
      <Circle cx="7.5" cy="17.8" r="2" stroke={color} strokeWidth={strokeWidth} />
      <Circle cx="17.5" cy="17.8" r="2" stroke={color} strokeWidth={strokeWidth} />
    </Svg>
  );
}

export function WalletIcon({ size = 22, color = '#0F5C5A', strokeWidth = 1.9 }: IconProps) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <Rect x="3.5" y="5.5" width="17" height="13" rx="2.2" stroke={color} strokeWidth={strokeWidth} />
      <Path
        d="M3.5 9.5H20.5"
        stroke={color}
        strokeWidth={strokeWidth}
      />
      <Circle cx="16.5" cy="14" r="1" fill={color} />
    </Svg>
  );
}

export function BellIcon({ size = 20, color = '#FFFFFF', strokeWidth = 1.9 }: IconProps) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <Path
        d="M6.5 16.5V10.5C6.5 7.46 8.96 5 12 5C15.04 5 17.5 7.46 17.5 10.5V16.5L19 18H5L6.5 16.5Z"
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinejoin="round"
      />
      <Path d="M10 18C10 19.1 10.9 20 12 20C13.1 20 14 19.1 14 18" stroke={color} strokeWidth={strokeWidth} />
    </Svg>
  );
}

export function DownloadIcon({ size = 20, color = '#FFFFFF', strokeWidth = 2 }: IconProps) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <Line x1="12" y1="4.5" x2="12" y2="15" stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" />
      <Polyline
        points="7.5 10.8 12 15.2 16.5 10.8"
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <Line x1="5" y1="19" x2="19" y2="19" stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" />
    </Svg>
  );
}

export function BackIcon({ size = 22, color = '#FFFFFF', strokeWidth = 2.2 }: IconProps) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <Polyline
        points="14.5 6 8.5 12 14.5 18"
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </Svg>
  );
}

export function ChevronRightIcon({ size = 18, color = '#7B8490', strokeWidth = 2 }: IconProps) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <Polyline
        points="9.5 6 15.5 12 9.5 18"
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </Svg>
  );
}

export function ChevronDownIcon({ size = 18, color = '#5B6572', strokeWidth = 2 }: IconProps) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <Polyline
        points="6.5 9.5 12 15 17.5 9.5"
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </Svg>
  );
}

export function SearchIcon({ size = 18, color = '#B7C0CC', strokeWidth = 2 }: IconProps) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <Circle cx="11" cy="11" r="6.5" stroke={color} strokeWidth={strokeWidth} />
      <Line x1="16" y1="16" x2="20" y2="20" stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" />
    </Svg>
  );
}

export function ClockIcon({ size = 20, color = '#B3261E', strokeWidth = 1.9 }: IconProps) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <Circle cx="12" cy="12" r="8.2" stroke={color} strokeWidth={strokeWidth} />
      <Polyline
        points="12 7.5 12 12 15.2 13.8"
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </Svg>
  );
}

export function AlertTriangleIcon({ size = 20, color = '#8A5A00', strokeWidth = 1.9 }: IconProps) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <Path
        d="M12 4.2L20 18.5H4L12 4.2Z"
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinejoin="round"
      />
      <Line x1="12" y1="9.8" x2="12" y2="13.8" stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" />
      <Circle cx="12" cy="16.2" r="0.9" fill={color} />
    </Svg>
  );
}

export function BankIcon({ size = 20, color = '#0F5C5A', strokeWidth = 1.9 }: IconProps) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <Path
        d="M3.5 9.5L12 4.5L20.5 9.5H3.5Z"
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinejoin="round"
      />
      <Line x1="6.5" y1="10.5" x2="6.5" y2="17.5" stroke={color} strokeWidth={strokeWidth} />
      <Line x1="12" y1="10.5" x2="12" y2="17.5" stroke={color} strokeWidth={strokeWidth} />
      <Line x1="17.5" y1="10.5" x2="17.5" y2="17.5" stroke={color} strokeWidth={strokeWidth} />
      <Line x1="4" y1="18.8" x2="20" y2="18.8" stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" />
    </Svg>
  );
}

export function InfoIcon({ size = 20, color = '#0B4644', strokeWidth = 1.9 }: IconProps) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <Circle cx="12" cy="12" r="8.2" stroke={color} strokeWidth={strokeWidth} />
      <Line x1="12" y1="11" x2="12" y2="15.8" stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" />
      <Circle cx="12" cy="8.2" r="0.9" fill={color} />
    </Svg>
  );
}

export function CheckIcon({ size = 18, color = '#1E7B4F', strokeWidth = 2.4 }: IconProps) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <Polyline
        points="5 12.5 10 17.5 19 7.5"
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </Svg>
  );
}

export function LogoutIcon({ size = 20, color = '#FFFFFF', strokeWidth = 1.9 }: IconProps) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <Path
        d="M14.5 5H6.5C5.95 5 5.5 5.45 5.5 6V18C5.5 18.55 5.95 19 6.5 19H14.5"
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
      />
      <Line x1="10.5" y1="12" x2="19.5" y2="12" stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" />
      <Polyline
        points="16 8.5 19.5 12 16 15.5"
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </Svg>
  );
}

export function CloseIcon({ size = 20, color = '#5B6572', strokeWidth = 2.1 }: IconProps) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <Line x1="6" y1="6" x2="18" y2="18" stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" />
      <Line x1="18" y1="6" x2="6" y2="18" stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" />
    </Svg>
  );
}
