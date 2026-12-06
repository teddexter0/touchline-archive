import {players,presets,aliases,styles} from './data.js';
export const normalize = value => String(value).normalize('NFKD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[^a-z0-9]+/g,' ').trim();
export function resolvePlayer(name) {const key=normalize(name);return players.find(p=>p.id===key||normalize(p.name)===key)?.id||aliases[key]||null;}
export function cardScore(card,slot) {const p=players.find(p=>p.id===slot.player);return (card.positions.includes(slot.position)?70:0)+(card.style===p?.style?30:0);}
export function recreate(preset,cards) {return preset.xi.map(s=>({...s,card:cards.filter(c=>c.player===s.player).sort((a,b)=>cardScore(b,s)-cardScore(a,s)||a.id.localeCompare(b.id))[0]||null}));}
export function eligibility(playerId,preset,scope='season') {return scope==='season' ? [...preset.xi.map(s=>s.player),...preset.bench].includes(playerId) : presets.filter(t=>t.club===preset.club).some(t=>eligibility(playerId,t));}
const positions = new Set(['GK','CB','LB','RB','DMF','CMF','AMF','LMF','RMF','LWF','RWF','SS','CF']);
export function parseCards(text) {
 const cards=[],errors=[]; const lines=text.split(/\r?\n/);
 if(lines.length>3000)throw Error('Use at most 3,000 lines per import.');
 lines.forEach((line,i)=>{if(!line.trim())return; const [name,label='My card',pos='',style='']=line.split('|').map(s=>s.trim());const player=resolvePlayer(name);
 if(!player||!players.some(p=>p.id===player)){errors.push(`Line ${i+1}: “${name.slice(0,70)}” is outside the reference dataset.`);return;}
 const p=players.find(p=>p.id===player);const pp=pos?pos.toUpperCase().split(',').map(s=>s.trim()):p.positions;
 if(pp.some(s=>!positions.has(s))){errors.push(`Line ${i+1}: use positions such as CB, CMF or CF.`);return;}
 if(label.length>100||style.length>100){errors.push(`Line ${i+1}: label or playstyle is too long.`);return;}
 cards.push({id:`import-${i}`,player,label:label||'My card',positions:pp,style:style||p.style});
 }); return {cards,errors};
}
export function parseManagers(text) {const managers=[],errors=[];text.split(/\r?\n/).forEach((line,i)=>{if(!line.trim())return;const [name,style]=line.split('|').map(s=>s.trim());if(!name||name.length>100||!styles.includes(style)){errors.push(`Manager line ${i+1}: use Name | ${styles.join(' / ')}.`);}else managers.push({name,style});});return {managers,errors};}
export function serializeCards(cards){return cards.map(c=>`${players.find(p=>p.id===c.player)?.name||c.player} | ${c.label} | ${c.positions.join(',')} | ${c.style}`).join('\n');}
export function validateCollection(value){return value&&value.version===1&&Array.isArray(value.cards)&&value.cards.length<=3000&&value.cards.every(c=>c&&typeof c.id==='string'&&typeof c.label==='string'&&c.label.length<=100&&typeof c.style==='string'&&c.style.length<=100&&players.some(p=>p.id===c.player)&&Array.isArray(c.positions)&&c.positions.length>0&&c.positions.every(p=>positions.has(p)))&&Array.isArray(value.managers)&&value.managers.length<=100&&value.managers.every(m=>m&&typeof m.name==='string'&&m.name.length<=100&&styles.includes(m.style));}
