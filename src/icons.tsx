// Small inline icons, so brand icons (GitHub, LinkedIn) always work
const make = (d: string) => ({ size = 18 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"
    strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={d} /></svg>
)

export const Download = make('M12 3v12m0 0 5-5m-5 5-5-5M4 21h16')
export const ExternalLink = make('M14 4h6v6M20 4l-9 9M19 14v6H4V5h6')
export const Mail = make('M3 5h18v14H3zM3 6l9 7 9-7')
export const Linkedin = make('M5 9v11M5 4v.01M11 20V9m0 5c0-6 9-7 9 0v6')
export const Github = make('M9 19c-4 1.5-4-2.5-6-3m12 6v-4a3 3 0 0 0-1-2.500c3 0 6-2 6-5.500.1-1.3-.3-2.500-1-3.500.3-1 .3-2 0-3 0 0-1 0-3 1.500a12 12 0 0 0-6 0C8 3 7 3 7 3c-.3 1-.3 2 0 3-.7 1-1.100 2.200-1 3.500 0 3.500 3 5.500 6 5.500a3 3 0 0 0-1 2.500v4')
