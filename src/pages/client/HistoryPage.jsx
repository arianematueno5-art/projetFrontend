import {useEffect,useMemo,useState} from "react";
import {useNavigate} from "react-router-dom";
import {Loader2,ClipboardList,Calendar,User,Star,Clock,CheckCircle2,XCircle,ChevronRight,Wrench,AlertCircle,Bell} from "lucide-react";
import {getMyRequests} from "../../api/client.api";

const STATUS={
pending:{label:"En attente",bg:"bg-orange-50",text:"text-orange-600",border:"border-orange-200",icon:Clock},
in_progress:{label:"En cours",bg:"bg-violet-50",text:"text-violet-600",border:"border-violet-200",icon:Wrench},
completed:{label:"Terminé",bg:"bg-green-50",text:"text-green-600",border:"border-green-200",icon:CheckCircle2},
cancelled:{label:"Annulé",bg:"bg-red-50",text:"text-red-600",border:"border-red-200",icon:XCircle}
};

const STATUS_ORDER=["in_progress","pending","completed","cancelled"];

function StatusBadge({status}){
const s=STATUS[status]||{label:status,bg:"bg-gray-50",text:"text-gray-600",border:"border-gray-200",icon:AlertCircle};
const Icon=s.icon;
return <span className={`inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-semibold ${s.bg} ${s.text} border ${s.border}`}><Icon className="w-3 h-3"/>{s.label}</span>;
}

function RequestCard({req,navigate}){
return (
<button onClick={()=>navigate(`/client/requests/${req.id}`)} className="w-full text-left bg-gray-50 hover:bg-violet-50 border border-gray-100 hover:border-violet-200 rounded-2xl p-4 transition group">
<div className="flex justify-between gap-4">
<div className="flex-1 min-w-0">
<div className="flex items-center gap-2 mb-2">
<StatusBadge status={req.status}/>
{req.category&&<span className="text-xs px-3 py-1 rounded-full bg-violet-100 text-violet-700 font-semibold">{req.category}</span>}
</div>
<h3 className="font-semibold text-gray-900 truncate">{req.title||"Intervention"}</h3>
<div className="flex flex-wrap gap-4 mt-2 text-xs text-gray-400">
<span className="flex items-center gap-1"><Calendar className="w-3.5 h-3.5"/>{new Date(req.createdAt).toLocaleDateString("fr-FR")}</span>
{req.technician?<span className="flex items-center gap-1 text-violet-600"><User className="w-3.5 h-3.5"/>{req.technician.name}</span>:<span className="italic">Technicien non assigné</span>}
{req.status==="completed"&&req.rating&&<span className="flex">{Array.from({length:5}).map((_,i)=><Star key={i} className={`w-3 h-3 ${i<req.rating?"fill-yellow-400 text-yellow-400":"text-gray-300"}`}/>)}</span>}
</div>
</div>
<ChevronRight className="w-5 h-5 text-gray-300 group-hover:text-violet-600 shrink-0"/>
</div>
</button>
);
}

function StatusGroup({status,items,navigate}){
if(items.length===0) return null;
const s=STATUS[status];
const Icon=s.icon;
return (
<div className="mb-8">
<div className="flex items-center gap-2 mb-4">
<div className={`w-8 h-8 rounded-xl ${s.bg} ${s.border} border flex items-center justify-center`}>
<Icon className={`w-4 h-4 ${s.text}`}/>
</div>
<h3 className="font-semibold text-gray-900">{s.label}</h3>
<span className="text-xs text-gray-400 font-medium">({items.length})</span>
</div>
<div className="space-y-3">
{items.map(req=><RequestCard key={req.id} req={req} navigate={navigate}/>)}
</div>
</div>
);
}

export default function HistoryPage(){
const navigate=useNavigate();
const [requests,setRequests]=useState([]);
const [loading,setLoading]=useState(true);

useEffect(()=>{
getMyRequests().then(data=>setRequests(Array.isArray(data)?data:[])).catch(console.error).finally(()=>setLoading(false));
},[]);

const sortedRequests=useMemo(()=>[...requests].sort((a,b)=>new Date(b.createdAt)-new Date(a.createdAt)),[requests]);

const grouped=useMemo(()=>{
const g={pending:[],in_progress:[],completed:[],cancelled:[]};
sortedRequests.forEach(r=>{
if(g[r.status]) g[r.status].push(r);
else (g.pending=g.pending||[]).push(r);
});
return g;
},[sortedRequests]);

return (
<div className="min-h-screen bg-gradient-to-br from-white via-violet-50 to-white p-6">

<div className="flex items-center justify-between mb-8">

<div className="flex items-center gap-4">
<div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-violet-600 to-purple-600 flex items-center justify-center">
<ClipboardList className="w-7 h-7 text-white"/>
</div>
<div>
<h1 className="text-2xl font-bold text-gray-900">Historique des demandes</h1>
<p className="text-sm text-gray-500">Suivez vos interventions et demandes.</p>
</div>
</div>

<div className="flex items-center gap-3 bg-white border border-violet-100 rounded-2xl px-4 py-3 shadow-sm">
<div className="relative w-11 h-11 rounded-xl bg-violet-100 flex items-center justify-center">
<Bell className="w-5 h-5 text-violet-600"/>
{requests.length>0&&<span className="absolute -top-2 -right-2 w-6 h-6 bg-red-500 text-white text-xs font-bold rounded-full flex items-center justify-center">{requests.length}</span>}
</div>
<div>
<p className="text-sm font-bold text-gray-900">{requests.length} demande{requests.length>1?"s":""}</p>
<p className="text-xs text-gray-500">historique</p>
</div>
</div>

</div>

{loading?
<div className="flex justify-center py-20"><Loader2 className="w-8 h-8 text-violet-600 animate-spin"/></div>
:requests.length===0?
<div className="bg-white border border-violet-100 rounded-3xl text-center py-20 shadow-sm">
<ClipboardList className="w-12 h-12 mx-auto text-violet-300"/>
<h2 className="font-bold text-gray-900 mt-4">Aucun historique</h2>
<p className="text-sm text-gray-500 mt-2">Vous n'avez aucune demande enregistrée.</p>
</div>
:
<div className="bg-white border border-violet-100 rounded-3xl p-6 shadow-sm">
{STATUS_ORDER.map(status=><StatusGroup key={status} status={status} items={grouped[status]} navigate={navigate}/>)}
</div>
}

</div>
);
}