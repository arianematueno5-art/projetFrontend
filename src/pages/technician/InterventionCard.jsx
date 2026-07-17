// src/pages/technician/InterventionCard.jsx

import {
  Calendar,
  Play,
  CheckCheck,
  Loader2,
  AlertTriangle,
  Minus,
  ArrowDown,
  User,
  MapPin,
  Wrench,
} from "lucide-react";


const priorityConfig = {
  high:{
    label:"Urgente",
    icon:AlertTriangle,
    color:"text-red-600",
    bg:"bg-red-50",
  },

  medium:{
    label:"Normale",
    icon:Minus,
    color:"text-orange-600",
    bg:"bg-orange-50",
  },

  low:{
    label:"Faible",
    icon:ArrowDown,
    color:"text-gray-500",
    bg:"bg-gray-50",
  }
};



const statusConfig = {

 pending:{
  label:"En attente",
  class:"bg-yellow-50 text-yellow-700 border-yellow-200"
 },

 in_progress:{
  label:"En cours",
  class:"bg-blue-50 text-blue-700 border-blue-200"
 },

 completed:{
  label:"Terminée",
  class:"bg-green-50 text-green-700 border-green-200"
 },

 cancelled:{
  label:"Annulée",
  class:"bg-gray-100 text-gray-500 border-gray-200"
 }

};



export default function InterventionCard({
 intervention,
 updatingId,
 onChangeStatus
}){


const i = intervention;

const updating = updatingId === i.id;


const finished =
 i.status==="completed" ||
 i.status==="cancelled";



const priority =
 priorityConfig[i.priority] || priorityConfig.low;


const PriorityIcon = priority.icon;


const status =
 statusConfig[i.status] || statusConfig.pending;



const date = i.scheduledAt
?
new Date(i.scheduledAt).toLocaleDateString(
"fr-FR",
{
 day:"numeric",
 month:"long",
 year:"numeric"
}
)
:
"Aucune date définie";



return (

<div
className={`
bg-white
border
border-gray-200
rounded-3xl
p-6
shadow-sm
hover:shadow-md
transition
${finished ? "opacity-70":""}
`}
>


{/* HEADER */}

<div className="flex justify-between gap-4 mb-5">


<div>

<h2 className="
text-lg
font-bold
text-gray-900
">
{i.title}
</h2>


<p className="
text-sm
text-gray-500
mt-2
line-clamp-2
">
{i.description}
</p>


</div>



<span
className={`
px-3
py-1
rounded-full
text-xs
font-semibold
border
${status.class}
`}
>
{status.label}
</span>


</div>





{/* INFORMATIONS */}

<div className="
grid
md:grid-cols-2
gap-4
mb-5
">


<div className="
flex
items-center
gap-2
text-sm
text-gray-600
">

<User className="w-4 h-4 text-violet-600"/>

<span>
{i.client?.name || "Client particulier"}
</span>

</div>



<div className="
flex
items-center
gap-2
text-sm
text-gray-600
">

<Wrench className="w-4 h-4 text-violet-600"/>

<span>
{i.category || "Intervention technique"}
</span>

</div>



<div className="
flex
items-center
gap-2
text-sm
text-gray-600
">

<MapPin className="w-4 h-4 text-violet-600"/>

<span>
{i.address || "Adresse non renseignée"}
</span>

</div>




<div className="
flex
items-center
gap-2
text-sm
text-gray-600
">

<Calendar className="w-4 h-4 text-violet-600"/>

<span>
{date}
</span>

</div>


</div>





{/* PRIORITE */}

<div className="
flex
items-center
justify-between
bg-gray-50
rounded-xl
p-3
mb-5
">


<div className={`
flex
items-center
gap-2
text-sm
font-medium
${priority.color}
`}>

<PriorityIcon className="w-4 h-4"/>

{priority.label}

</div>


</div>







{/* ACTION */}

{!finished && (

<div className="flex gap-3">


{
i.status==="pending" &&

<button

disabled={updating}

onClick={()=>
onChangeStatus(
i.id,
"in_progress"
)
}

className="
flex
items-center
gap-2
px-5
py-2.5
rounded-xl
bg-violet-600
hover:bg-violet-500
text-white
text-sm
font-semibold
transition
disabled:opacity-50
"

>

{
updating
?
<Loader2 className="w-4 h-4 animate-spin"/>
:
<Play className="w-4 h-4"/>
}

Démarrer


</button>


}




{
i.status==="in_progress" &&

<button

disabled={updating}

onClick={()=>
onChangeStatus(
i.id,
"completed"
)
}

className="
flex
items-center
gap-2
px-5
py-2.5
rounded-xl
bg-green-600
hover:bg-green-500
text-white
text-sm
font-semibold
transition
disabled:opacity-50
"

>

{
updating
?
<Loader2 className="w-4 h-4 animate-spin"/>
:
<CheckCheck className="w-4 h-4"/>
}

Terminer


</button>


}


</div>

)}



</div>


);


}