import * as React from 'react'

/** 全部图标为内联 SVG，描边使用 currentColor，避免引入图标库。 */
function Svg({ size = 18, className, children, viewBox = '0 0 24 24' }) {
  return (
    <svg
      className={className}
      width={size}
      height={size}
      viewBox={viewBox}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      {children}
    </svg>
  )
}

export function MicIcon(props) {
  return (
    <Svg {...props}>
      <rect x="9" y="3" width="6" height="11" rx="3" />
      <path d="M5.5 11.5a6.5 6.5 0 0 0 13 0" />
      <path d="M12 18v3" />
      <path d="M8.5 21h7" />
    </Svg>
  )
}

export function StopIcon(props) {
  return (
    <Svg {...props}>
      <rect x="6.5" y="6.5" width="11" height="11" rx="2.5" fill="currentColor" stroke="none" />
    </Svg>
  )
}

export function SendIcon(props) {
  return (
    <Svg {...props}>
      <path d="M12 19V5" />
      <path d="m6 11 6-6 6 6" />
    </Svg>
  )
}

export function PaperclipIcon(props) {
  return (
    <Svg {...props}>
      <path d="m20 11.5-7.6 7.6a4.8 4.8 0 0 1-6.8-6.8l8.3-8.3a3.2 3.2 0 0 1 4.5 4.5l-8.2 8.2a1.7 1.7 0 0 1-2.4-2.4l7.1-7.1" />
    </Svg>
  )
}

export function VolumeIcon(props) {
  return (
    <Svg {...props}>
      <path d="M4 9.5h3.5L13 5v14l-5.5-4.5H4z" />
      <path d="M16.5 8.5a5 5 0 0 1 0 7" />
      <path d="M18.8 6.2a8.2 8.2 0 0 1 0 11.6" />
    </Svg>
  )
}

export function VolumeOffIcon(props) {
  return (
    <Svg {...props}>
      <path d="M4 9.5h3.5L13 5v14l-5.5-4.5H4z" />
      <path d="m16.5 9.5 5 5" />
      <path d="m21.5 9.5-5 5" />
    </Svg>
  )
}

export function WaveIcon(props) {
  return (
    <Svg {...props}>
      <path d="M3 12h2" />
      <path d="M7 8.5v7" />
      <path d="M11 5.5v13" />
      <path d="M15 8.5v7" />
      <path d="M19 10.5v3" />
    </Svg>
  )
}

export function SparkIcon(props) {
  return (
    <Svg {...props}>
      <path d="M12 3.5c.6 4.2 2.4 6 6.5 6.5-4.1.6-5.9 2.4-6.5 6.5-.6-4.1-2.4-5.9-6.5-6.5 4.1-.5 5.9-2.3 6.5-6.5Z" />
      <path d="M18.5 15.5c.3 2 1.2 2.9 3 3.2-1.8.4-2.7 1.3-3 3.3-.3-2-1.2-2.9-3-3.3 1.8-.3 2.7-1.2 3-3.2Z" />
    </Svg>
  )
}

export function ClockIcon(props) {
  return (
    <Svg {...props}>
      <circle cx="12" cy="12" r="8.5" />
      <path d="M12 7.5V12l3.2 2" />
    </Svg>
  )
}

export function CheckIcon(props) {
  return (
    <Svg {...props}>
      <path d="m5 12.5 4.2 4.2L19 6.5" />
    </Svg>
  )
}

export function CheckCircleIcon(props) {
  return (
    <Svg {...props}>
      <circle cx="12" cy="12" r="8.5" />
      <path d="m8.5 12.2 2.4 2.4 4.6-4.9" />
    </Svg>
  )
}

export function XIcon(props) {
  return (
    <Svg {...props}>
      <path d="m6.5 6.5 11 11" />
      <path d="m17.5 6.5-11 11" />
    </Svg>
  )
}

export function AlertIcon(props) {
  return (
    <Svg {...props}>
      <path d="M12 4.2 21 19.5H3z" />
      <path d="M12 9.6v4.2" />
      <path d="M12 16.6h.01" />
    </Svg>
  )
}

export function InfoIcon(props) {
  return (
    <Svg {...props}>
      <circle cx="12" cy="12" r="8.5" />
      <path d="M12 11v5" />
      <path d="M12 8h.01" />
    </Svg>
  )
}

export function RefreshIcon(props) {
  return (
    <Svg {...props}>
      <path d="M4.5 11a7.5 7.5 0 0 1 12.6-4.6L20 9.2" />
      <path d="M20 4.5v4.7h-4.7" />
      <path d="M19.5 13a7.5 7.5 0 0 1-12.6 4.6L4 14.8" />
      <path d="M4 19.5v-4.7h4.7" />
    </Svg>
  )
}

export function DownloadIcon(props) {
  return (
    <Svg {...props}>
      <path d="M12 4v10" />
      <path d="m7.5 10 4.5 4.5L16.5 10" />
      <path d="M5 19.5h14" />
    </Svg>
  )
}

export function PlayIcon(props) {
  return (
    <Svg {...props}>
      <path d="M8 5.5 18 12 8 18.5z" fill="currentColor" stroke="none" />
    </Svg>
  )
}

export function ArrowRightIcon(props) {
  return (
    <Svg {...props}>
      <path d="M5 12h13" />
      <path d="m13 7 5 5-5 5" />
    </Svg>
  )
}

export function ArrowDownIcon(props) {
  return (
    <Svg {...props}>
      <path d="M12 5v13" />
      <path d="m6.5 12.5 5.5 5.5 5.5-5.5" />
    </Svg>
  )
}

export function ChevronDownIcon(props) {
  return (
    <Svg {...props}>
      <path d="m6 9.5 6 6 6-6" />
    </Svg>
  )
}

export function FileIcon(props) {
  return (
    <Svg {...props}>
      <path d="M6 3.5h7l5 5v12H6z" />
      <path d="M13 3.5v5h5" />
      <path d="M9 13h6" />
      <path d="M9 16.5h4" />
    </Svg>
  )
}

export function TrashIcon(props) {
  return (
    <Svg {...props}>
      <path d="M4.5 7h15" />
      <path d="M9 7V4.8h6V7" />
      <path d="m6.5 7 .8 12.2h9.4L17.5 7" />
      <path d="M10.5 11v4.5" />
      <path d="M13.5 11v4.5" />
    </Svg>
  )
}

export function PauseIcon(props) {
  return (
    <Svg {...props}>
      <path d="M8.5 5v14" />
      <path d="M15.5 5v14" />
    </Svg>
  )
}

export function DotIcon(props) {
  return (
    <Svg {...props}>
      <circle cx="12" cy="12" r="3.5" fill="currentColor" stroke="none" />
    </Svg>
  )
}
