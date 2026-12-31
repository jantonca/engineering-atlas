import {printAt as early} from './season.ts'
// The second still must be after the last reading and before the camera zooms.
export const printAt={...early,wait:[.76,.69,.929,.82,.87],decide:[.72,.83,.78,.728,.91]}
export type Chapter=keyof typeof printAt
