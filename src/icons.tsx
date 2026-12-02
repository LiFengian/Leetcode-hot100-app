import type { CSSProperties } from 'react';

const paths = {
  layers: 'm12 3 9 5-9 5-9-5 9-5Z M3 12l9 5 9-5 M3 16l9 5 9-5',
  dashboard: 'M3 3h7v7H3z M14 3h7v7h-7z M3 14h7v7H3z M14 14h7v7h-7z',
  book: 'M3 4.5c3-1.2 6-.8 9 1.1 3-1.9 6-2.3 9-1.1v14c-3-1.1-6-.8-9 1.2-3-2-6-2.3-9-1.2z M12 5.6v14',
  flow: 'M9 2.5h6v5H9z M2.5 16h6v5h-6z M15.5 16h6v5h-6z M12 7.5v4.2 M5.5 16v-4.3h13V16',
  problem: 'M5 3h11l3 3v15H5z M15 3v4h4 M8 11h8 M8 15h6',
  record: 'M5 21V4 M5 21h15 M9 17v-5 M13.5 17V8 M18 17V5',
  bookmark: 'M6 4a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v17l-6-4-6 4z',
  history: 'M3.5 10a8.5 8.5 0 1 1 .3 5 M3 5v5h5 M12 7v5l3 2',
  clock: 'M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0z M12 6.8v5.5l3.5 2',
  search: 'M16.5 10.3a6.2 6.2 0 1 1-12.4 0 6.2 6.2 0 0 1 12.4 0z M15 15l5.6 5.6',
  calendar: 'M4 5h16v15H4z M8 3v4 M16 3v4 M4 10h16',
  sun: 'M16 12a4 4 0 1 1-8 0 4 4 0 1 1 8 0z M12 2v2 M12 20v2 M2 12h2 M20 12h2 M5 5l1.5 1.5 M17.5 17.5 19 19 M5 19l1.5-1.5 M17.5 6.5 19 5',
  moon: 'M20.4 14A8.8 8.8 0 0 1 10 3.6 9 9 0 1 0 20.4 14z',
  chevron: 'm9 5 7 7-7 7', down: 'm5 9 7 7 7-7', back: 'm15 5-7 7 7 7',
  arrow: 'M5 12h14 M13 6l6 6-6 6', external: 'M13 4h7v7 M20 4 10 14 M9 5H4v15h15v-5',
  flame: 'M13 2c1 6-4 6.3-2.2 10.2 1.4-.3 2.6-2.3 2.8-3.8 3.4 2.4 5.4 5.5 4.3 9a6.6 6.6 0 0 1-12.8-2.8C5.7 10 9.9 8.6 13 2z',
  target: 'M21 12a9 9 0 1 1-9-9 M17 12a5 5 0 1 1-5-5 M12 12l7-7 M17 3v4h4',
  code: 'm7.5 8-4.5 4 4.5 4 M16.5 8l4.5 4-4.5 4 M14 5l-4 14',
  terminal: 'm5 6 5 5-5 5 M12 17h7',
  database: 'M3.5 6c0-4.5 17-4.5 17 0s-17 4.5-17 0z M3.5 6v12c0 4.5 17 4.5 17 0V6 M3.5 12c0 4.5 17 4.5 17 0',
  stack: 'm12 3 9 5-9 5-9-5 9-5z M3 12l9 5 9-5 M3 16l9 5 9-5',
  command: 'M8 8h8v8H8z M8 8H5a3 3 0 1 1 3-3z M16 8V5a3 3 0 1 1 3 3z M16 16h3a3 3 0 1 1-3 3z M8 16v3a3 3 0 1 1-3-3z',
  laptop: 'M4.5 4.5h15v12h-15z M2 20h20l-2.5-3.5h-15z',
  check: 'm4 12 5 5L20 6', copy: 'M8.5 8.5H21V21H8.5z M16 5V3H3v13h2',
  note: 'M4 4h10 M4 4v16h16v-9 M9 15l.9-4L18 3l3 3-8 8-4 1z',
  x: 'm6 6 12 12 M18 6 6 18', folder: 'M3 6h6l2 2h10v12H3z',
  grid: 'M3 3h18v18H3z M3 9h18 M3 15h18 M9 3v18 M15 3v18',
  pin: 'M5 4h14v5l-3 2v3l3 3H5l3-3v-3L5 9z M12 17v5',
  cloud: 'M7 18H6a4 4 0 0 1-.8-7.9A6.8 6.8 0 0 1 18 8.5a4.8 4.8 0 0 1 .5 9.5H17 M9 15l2 2 4-5',
  list: 'M9 6h12 M9 12h12 M9 18h12 M3 6h1 M3 12h1 M3 18h1',
} as const;
export type IconName = keyof typeof paths;
export function Icon({name, size=20, style, className=''}:{name: IconName; size?:number; style?:CSSProperties;className?:string}) {
  return <svg aria-hidden="true" className={className} width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round" style={style}><path d={paths[name]}/></svg>;
}
export function BrandMark(){return <span className="brand-mark"><Icon name="layers" size={25}/></span>}
