export default function StatusBadge({status}:{status:string}){
 const color:Record<string,string>={pending:'text-amber-300 border-amber-900',processing:'text-sky-200 border-sky-900',shipped:'text-[#D6AD55] border-[#5a4a22]',delivered:'text-emerald-300 border-emerald-900',cancelled:'text-red-300 border-red-900',paid:'text-emerald-300 border-emerald-900'};
 return <span className={`text-[11px] tracking-widest uppercase border px-2 py-1 ${color[status]||'text-[#A1A1AA] border-[#333]'}`}>{status}</span>;
}
