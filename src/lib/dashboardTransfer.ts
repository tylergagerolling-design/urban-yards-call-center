import type{Prospect}from'../types';
/** Integration boundary for the existing Owner Dashboard. Final table/function mapping must be verified against the live dashboard schema before enabling writes. */
export type TransferMatch={type:'contact'|'property'|'lead';id:string;label:string};
export type TransferPreview={prospect:Prospect;matches:TransferMatch[];services:string[];interestNotes:string;followUpAt?:string};
export interface DashboardTransferAdapter{preview(prospect:Prospect):Promise<TransferPreview>;commit(preview:TransferPreview):Promise<{destinationId:string;destinationType:string}>}
export class DisabledDashboardTransfer implements DashboardTransferAdapter{async preview(prospect:Prospect){return{prospect,matches:[],services:prospect.services,interestNotes:prospect.summary||'',followUpAt:prospect.followUpAt}}async commit(preview:TransferPreview):Promise<{destinationId:string;destinationType:string}>{void preview;throw new Error('Dashboard transfer is disabled until the destination schema mapping is verified.')}}
