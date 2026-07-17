import {useEffect,useMemo,useState} from "react";
import {useNavigate} from "react-router-dom";
import {Loader2,ClipboardList,Calendar,User,Star,Clock,CheckCircle2,XCircle,ChevronRight,Wrench,AlertCircle,ArrowLeft,BarChart3,Bell} from "lucide-react";
import {Doughnut,Bar} from "react-chartjs-2";
import {Chart as ChartJS,ArcElement,Tooltip,Legend,CategoryScale,LinearScale,BarElement} from "chart.js";
import {getMyRequests} from "../../api/client.api";

ChartJS.register(ArcElement,Tooltip,Legend,CategoryScale,LinearScale,BarElement);

const STATUS={
pending:{label:"En attente",bg:"bg-orange-100",text:"text-orange-700",border:"border-orange-200",icon:Clock},
in_progress:{label:"En cours",bg:"bg-violet-100",text:"text-violet-700",border:"border-violet-200",icon:Wrench},
completed:{label:"Terminée",bg:"bg-green-100",text:"text-green-700",border:"border-green-200",icon:CheckCircle2},
cancelled:{label:"Annulée",bg:"bg-red-100",text:"text-red-700",border:"border-red-200",icon:XCircle}
};

function StatusBadge({status}){const s=STATUS[status]||{label:status,bg:"bg-gray-100",text:"text-gray-600",border:"border-gray-200",icon:AlertCircle};const Icon=s.icon;return <span className={`inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-semibold ${s.bg} ${s.text} border ${s.border}`}><Icon className="w-3 h-3"/>{s.label}</span>;}

export default function HistoryPage(){

const navigate=useNavigate();
const [requests,setRequests]=useState([]);
const [loading,setLoading]=useState(true);

useEffect(()=>{getMyRequests().then(r=>setRequests(Array.isArray(r)?r:[])).catch(console.error).finally(()=>setLoading(false));},[]);

const counts=useMemo(()=>({
pending:requests.filter(r=>r.status==="pending").length,
in_progress:requests.filter(r=>r.status==="in_progress").length,
completed:requests.filter(r=>r.status==="completed").length,
cancelled:requests.filter(r=>r.status==="cancelled").length
}),[requests]);

const categoryData=useMemo(()=>{const o={};requests.forEach(r=>{const c=r.category||"Autre";o[c]=(o[c]||0)+1});return o;},[requests]);

const categoryLabels=Object.keys(categoryData);

const sortedRequests=useMemo(()=>[...requests].sort((a,b)=>new Date(b.createdAt)-new Date(a.createdAt)),[requests]);

const doughnutData={labels:["En attente","En cours","Terminée","Annulée"],datasets:[{data:[counts.pending,counts.in_progress,counts.completed,counts.cancelled],backgroundColor:["#f97316","#8b5cf6","#22c55e","#ef4444"],borderWidth:3}]};

const barData={labels:categoryLabels,datasets:[{data:Object.values(categoryData),backgroundColor:"#8b5cf6",borderRadius:10}]};

const doughnutOptions={responsive:true,maintainAspectRatio:false,cutout:"70%",plugins:{legend:{position:"bottom"}}};
const barOptions={responsive:true,maintainAspectRatio:false,plugins:{legend:{display:false}}};

return(
<div className="min-h-screen bg-gradient-to-br from-violet-100 via-white to-violet-50 p-6">

<div className="flex flex-wrap justify-between items-center gap-4 mb-8">

<div className="flex items-center gap-4">

<div className="w-16 h-16 rounded-3xl bg-gradient-to-br from-violet-700 to-purple-600 flex items-center justify-center shadow-xl">
<ClipboardList className="w-8 h-8 text-white"/>
</div>

<div>
<h1 className="text-3xl font-extrabold text-gray-900">Historique des demandes</h1>
<p className="text-gray-500 mt-1">Consultez toutes vos interventions en quelques secondes.</p>
</div>

</div>

<div className="bg-white rounded-3xl border border-violet-100 shadow-lg px-5 py-4 flex items-center gap-4">

<div className="relative w-14 h-14 rounded-2xl bg-violet-100 flex items-center justify-center">
<Bell className="w-6 h-6 text-violet-700"/>
{requests.length>0&&<span className="absolute -top-2 -right-2 w-7 h-7 rounded-full bg-red-500 text-white text-xs font-bold flex items-center justify-center">{requests.length}</span>}
</div>

<div>
<p className="font-bold text-gray-900">{requests.length} demande{requests.length>1?"s":""}</p>
<p className="text-xs text-gray-500">Historique enregistré</p>
</div>

</div>

</div>

{loading?

<div className="flex flex-col items-center justify-center py-32 gap-4">
<Loader2 className="w-10 h-10 animate-spin text-violet-600"/>
<p className="text-gray-500">Chargement...</p>
</div>

:requests.length===0?

<div className="bg-white rounded-3xl border border-violet-100 shadow-lg py-24 text-center">
<ClipboardList className="w-14 h-14 text-violet-300 mx-auto"/>
<h2 className="text-xl font-bold mt-4 text-gray-900">Aucune demande</h2>
<p className="text-gray-500 mt-2">Votre historique apparaîtra ici.</p>
</div>

:

<>
<div className="grid grid-cols-2 xl:grid-cols-4 gap-5 mb-8">

{[
["Total",requests.length,ClipboardList,"from-violet-600 to-purple-600"],
["En attente",counts.pending,Clock,"from-orange-500 to-amber-500"],
["En cours",counts.in_progress,Wrench,"from-indigo-500 to-violet-600"],
["Terminées",counts.completed,CheckCircle2,"from-green-500 to-emerald-600"]
].map(([t,v,I,g])=>

<div key={t} className="bg-white rounded-3xl border border-violet-100 shadow-lg p-6 hover:-translate-y-1 transition">

<div className={`w-12 h-12 rounded-2xl bg-gradient-to-r ${g} flex items-center justify-center mb-4`}>
<I className="w-6 h-6 text-white"/>
</div>

<p className="text-3xl font-extrabold text-gray-900">{v}</p>
<p className="text-gray-500 mt-1 text-sm">{t}</p>

</div>

)}

</div>

<div className="bg-white rounded-3xl border border-violet-100 shadow-lg p-6 mb-8">
<div className="flex items-center gap-3 mb-5"><div className="w-10 h-10 rounded-xl bg-violet-100 flex items-center justify-center"><BarChart3 className="w-5 h-5 text-violet-600"/></div><h3 className="font-bold text-gray-900">Répartition des demandes</h3></div>
<div className="h-72 max-w-md mx-auto"><Doughnut data={doughnutData} options={doughnutOptions}/></div>
</div>

{categoryLabels.length>0&&

<div className="bg-white rounded-3xl border border-violet-100 shadow-lg p-6 mb-8">

<div className="flex items-center gap-3 mb-5">
<div className="w-10 h-10 rounded-xl bg-violet-100 flex items-center justify-center"><BarChart3 className="w-5 h-5 text-violet-600"/></div>
<h3 className="font-bold text-gray-900">Demandes par catégorie</h3>
</div>

<div className="h-72">
<Bar data={barData} options={barOptions}/>
</div>

</div>

}

<div className="bg-white rounded-3xl border border-violet-100 shadow-lg p-6">

<div className="flex items-center justify-between mb-6">
<h2 className="text-lg font-bold text-gray-900">Historique complet</h2>
<span className="px-4 py-2 rounded-full bg-violet-100 text-violet-700 font-bold text-sm">{requests.length} demande{requests.length>1?"s":""}</span>
</div>

<div className="space-y-4">

{sortedRequests.map(req=>

<button key={req.id} onClick={()=>navigate(`/client/requests/${req.id}`)} className="w-full text-left bg-gradient-to-r from-white to-violet-50 hover:from-violet-50 hover:to-violet-100 border border-violet-100 hover:border-violet-300 rounded-3xl p-5 transition-all duration-300 hover:shadow-lg">

<div className="flex justify-between gap-4">

<div className="flex-1">

<div className="flex flex-wrap items-center gap-2 mb-3">

<StatusBadge status={req.status}/>

{req.category&&<span className="px-3 py-1 rounded-full bg-violet-100 text-violet-700 text-xs font-bold">{req.category}</span>}

</div>

<h3 className="text-lg font-bold text-gray-900 mb-3">{req.title||"Intervention"}</h3>

<div className="flex flex-wrap gap-5 text-sm text-gray-500">

<span className="flex items-center gap-2">
<Calendar className="w-4 h-4 text-violet-600"/>
{new Date(req.createdAt).toLocaleDateString("fr-FR")}
</span>

{req.technician?

<span className="flex items-center gap-2 font-semibold text-violet-700">
<User className="w-4 h-4"/>
{req.technician.name}
</span>

:

<span className="italic text-gray-400">
Technicien non assigné
</span>

}

{req.status==="completed"&&req.rating&&

<span className="flex items-center gap-1">

{Array.from({length:5}).map((_,i)=>

<Star key={i} className={`w-4 h-4 ${i<req.rating?"fill-yellow-400 text-yellow-400":"text-gray-300"}`}/>

)}

</span>

}

</div>

</div>

<div className="flex items-center">
<ChevronRight className="w-6 h-6 text-violet-400 group-hover:text-violet-700"/>
</div>

</div>

</button>

)}

</div>

</div>

</>

}

</div>

);

}
