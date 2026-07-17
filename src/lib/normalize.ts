export const normalizePhone=(value:string)=>{const digits=value.replace(/\D/g,'');return digits.length===11&&digits.startsWith('1')?digits.slice(1):digits};
export const normalizeEmail=(value:string)=>value.trim().toLowerCase();
export const normalizeDomain=(value:string)=>{if(!value.trim())return'';try{const candidate=/^https?:\/\//i.test(value)?value:`https://${value}`;return new URL(candidate).hostname.toLowerCase().replace(/^www\./,'')}catch{return value.trim().toLowerCase().replace(/^www\./,'').split('/')[0]}};
export const normalizeText=(value:string)=>value.toLowerCase().normalize('NFKD').replace(/[^a-z0-9]/g,'');
export const formatPhone=(value:string)=>{const n=normalizePhone(value);return n.length===10?`(${n.slice(0,3)}) ${n.slice(3,6)}-${n.slice(6)}`:value};
