import { useEffect, useState } from "react";
import { Bell, CheckCheck, Loader2, User, Phone, Calendar, AlertTriangle, Wrench, X } from "lucide-react";
import { getPendingRequests, acceptRequest } from "../../api/technician.api";

export default function AvailableRequests() {

  const [pending,setPending]=useState([]);
  const [loading,setLoading]=useState(true);
  const [error,setError]=useState("");
  const [accepting,setAccepting]=useState(null);

  const load=async()=>{
    setLoading(true);
    setError("");

    try{
      const data=await getPendingRequests();
      setPending(Array.isArray(data)?data:[]);
    }catch{
      setError("Impossible de charger les demandes.");
    }finally{
      setLoading(false);
    }
  };

  useEffect(()=>{load()},[]);


  const handleAccept=async(id)=>{
    setAccepting(id);

    try{
      await acceptRequest(id);
      setPending(p=>p.filter(r=>r.id!==id));
    }catch(e){
      alert(e.message || "Erreur lors de l'acceptation.");
    }finally{
      setAccepting(null);
    }
  };


  return (
    <div className="min-h-screen bg-gradient-to-br from-white via-violet-50 to-white p-6">


      {/* HEADER */}
      <div className="flex justify-between items-center mb-8">

        <div className="flex items-center gap-4">

          <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-violet-600 to-purple-600 flex items-center justify-center shadow-lg">
            <Bell className="w-7 h-7 text-white"/>
          </div>

          <div>
            
            <h1 className="text-2xl font-bold text-gray-900">
              Demandes disponibles
            </h1>

            <p className="text-sm text-gray-500">
              Nouvelles demandes clients disponibles.
            </p>
          </div>

        </div>


        {/* NOTIFICATION */}
        <div className="flex items-center gap-3 bg-white border border-violet-100 rounded-2xl px-4 py-3 shadow-sm">

          <div className="relative w-11 h-11 rounded-xl bg-violet-100 flex items-center justify-center">

            <Bell className="w-5 h-5 text-violet-600"/>

            {pending.length>0 &&
              <span className="absolute -top-2 -right-2 w-6 h-6 rounded-full bg-red-500 text-white text-xs font-bold flex items-center justify-center">
                {pending.length}
              </span>
            }

          </div>

          <div>
            <p className="text-sm font-bold text-gray-900">
              {pending.length} demande{pending.length>1?"s":""}
            </p>
            <p className="text-xs text-gray-500">
              en attente
            </p>
          </div>

        </div>

      </div>



      {/* LOADING */}
      {loading &&
        <div className="flex flex-col items-center py-20 gap-3">
          <Loader2 className="w-8 h-8 text-violet-600 animate-spin"/>
          <p className="text-sm text-gray-500">
            Chargement des demandes...
          </p>
        </div>
      }



      {/* ERROR */}
      {error &&
        <div className="bg-white border border-red-200 rounded-2xl p-5 flex items-center gap-3 shadow">

          <AlertTriangle className="w-5 h-5 text-red-500"/>

          <p className="text-sm text-gray-700">
            {error}
          </p>

          <button onClick={load} className="ml-auto text-violet-600 font-bold text-sm">
            Réessayer
          </button>

        </div>
      }



      {/* EMPTY */}
      {!loading && !error && pending.length===0 &&
        <div className="bg-white border border-violet-100 rounded-3xl py-20 text-center shadow-sm">

          <Bell className="w-12 h-12 mx-auto text-violet-300 mb-4"/>

          <h2 className="text-lg font-bold text-gray-900">
            Aucune demande disponible
          </h2>

          <p className="text-sm text-gray-500 mt-2">
            Les nouvelles demandes clients apparaîtront ici.
          </p>

        </div>
      }




      {/* LISTE */}
      {!loading && !error && pending.length>0 && (

        <div className="space-y-5">


          {pending.map(req=>(

            <div key={req.id} className="bg-white border border-violet-100 rounded-3xl p-6 shadow-sm hover:shadow-md transition">


              <div className="flex items-center gap-2 mb-4">

                <span className="flex items-center gap-1 bg-violet-100 text-violet-700 px-3 py-1 rounded-full text-xs font-bold">
                  <Wrench className="w-3 h-3"/>
                  {req.category?.description || "Intervention"}
                </span>

                <span className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-xs font-bold">
                  Nouvelle
                </span>

                <span className="ml-auto text-xs font-bold text-violet-600">
                  #DM-{String(req.id).padStart(3,"0")}
                </span>

              </div>

              <p className="text-sm text-gray-600 mb-5">
                {req.description || "Aucune description fournie."}
              </p>

              <div className="grid md:grid-cols-3 gap-3 mb-6">

                <div className="flex items-center gap-3 bg-violet-50 rounded-xl p-3">
                  <User className="text-violet-600 w-4 h-4"/>
                  <span className="text-sm font-semibold text-gray-900">
                    {req.particulier?.user?.firstName || "Nom"} {req.particulier?.user?.lastName || ""}
                  </span>
                </div>


                <div className="flex items-center gap-3 bg-orange-50 rounded-xl p-3">
                  <Phone className="text-orange-500 w-4 h-4"/>
                  <span className="text-sm font-semibold text-gray-900">
                    {req.particulier?.user?.phoneNumber || "Non renseigné"}
                  </span>
                </div>


                <div className="flex items-center gap-3 bg-violet-50 rounded-xl p-3">
                  <Calendar className="text-violet-600 w-4 h-4"/>
                  <span className="text-sm font-semibold text-gray-900">
                    {new Date(req.date || req.createdAt).toLocaleDateString("fr-FR")}
                  </span>
                </div>


              </div>



              <div className="flex items-center gap-3">
                <button
                  disabled={accepting===req.id}
                  onClick={()=>handleAccept(req.id)}
                  className="flex items-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-violet-600 to-purple-600 text-white font-semibold text-sm disabled:opacity-50"
                >
                  {accepting===req.id
                    ? <Loader2 className="w-4 h-4 animate-spin"/>
                    : <CheckCheck className="w-4 h-4"/>
                  }
                  {accepting===req.id ? "Acceptation..." : "Accepter la demande"}
                </button>

                <button
                  onClick={()=>setPending(p=>p.filter(r=>r.id!==req.id))}
                  className="flex items-center gap-2 px-6 py-3 rounded-xl border border-red-200 bg-red-50 text-red-600 font-semibold text-sm hover:bg-red-100 transition"
                >
                  <X className="w-4 h-4"/>
                  Refuser
                </button>
              </div>


            </div>

          ))}


        </div>

      )}
    </div>
  );
}