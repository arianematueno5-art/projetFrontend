import React, { useState } from "react";
import { Camera, Trash2, CheckCircle2, MapPin, Phone, User, Wrench } from "lucide-react";

const specialties = ["Électricité","Plomberie","Climatisation","Informatique","Menuiserie","Serrurerie","Peinture","Maçonnerie","Autre"];
const skillsList = ["Installation","Dépannage","Maintenance","Réparation","Diagnostic","Rénovation","Conseil client","Intervention urgente"];

export default function ProfilePage() {

  const [profileSaved,setProfileSaved] = useState(false);
  const [savingProfile,setSavingProfile] = useState(false);
  const [photo,setPhoto] = useState(null);

  const [profileForm,setProfileForm] = useState({
    firstName:"",
    lastName:"",
    phone:"",
    address:"",
    specialty:"",
    skills:[],
    availability:true
  });


  const inputClass = "w-full mt-1 p-3 rounded-xl border border-violet-200 bg-white text-gray-900 placeholder-gray-400 outline-none focus:ring-2 focus:ring-violet-400 transition";


  const handlePhoto = (e)=>{
    const file = e.target.files[0];
    if(file) setPhoto(URL.createObjectURL(file));
  };


  const removePhoto = ()=>{
    setPhoto(null);
  };


  const handleSkill = (skill)=>{
    setProfileForm(f=>({
      ...f,
      skills:f.skills.includes(skill)
      ? f.skills.filter(s=>s!==skill)
      : [...f.skills,skill]
    }));
  };


  const handleSaveProfile = (e)=>{
    e.preventDefault();
    setSavingProfile(true);

    setTimeout(()=>{
      setSavingProfile(false);
      setProfileSaved(true);

      setTimeout(()=>setProfileSaved(false),3000);

    },1000);
  };


  return (

    <div className="min-h-screen bg-gradient-to-br from-white via-violet-50 to-white p-6">


      {profileSaved &&
      <div className="mb-5 p-3 bg-green-50 border border-green-200 text-green-700 rounded-xl flex items-center gap-2 text-sm">
        <CheckCircle2 className="w-4 h-4"/>
        Profil mis à jour avec succès
      </div>
      }


      <div className="max-w-4xl mx-auto bg-white border border-violet-100 rounded-3xl shadow-sm p-8">


        {/* PHOTO */}

        <div className="flex items-center gap-6 mb-8">

          <div className="relative">

            <div className="w-28 h-28 rounded-full bg-violet-100 border-4 border-violet-200 overflow-hidden flex items-center justify-center">

              {photo ?
              <img src={photo} alt="Profil" className="w-full h-full object-cover"/>
              :
              <User className="w-12 h-12 text-violet-400"/>
              }

            </div>


            <label className="absolute bottom-0 right-0 bg-violet-600 text-white p-2 rounded-full cursor-pointer hover:bg-violet-500">

              <Camera className="w-4 h-4"/>

              <input type="file" accept="image/*" hidden onChange={handlePhoto}/>

            </label>

          </div>


          <div>

            <h2 className="text-xl font-bold text-gray-900">
              Profil professionnel
            </h2>

            <p className="text-sm text-gray-500">
              Présentez vos informations pour les clients.
            </p>


            {photo &&
            <button
            onClick={removePhoto}
            className="mt-3 flex items-center gap-2 text-sm text-red-500">

              <Trash2 className="w-4 h-4"/>
              Supprimer la photo

            </button>
            }

          </div>

        </div>



        <form onSubmit={handleSaveProfile} className="space-y-6">


          {/* INFORMATIONS */}

          <div className="grid md:grid-cols-2 gap-4">


            <div>
              <label className="text-sm text-gray-700">
                Prénom
              </label>

              <input
              value={profileForm.firstName}
              onChange={e=>setProfileForm({...profileForm,firstName:e.target.value})}
              placeholder="Ex : Jean"
              className={inputClass}/>
            </div>



            <div>
              <label className="text-sm text-gray-700">
                Nom
              </label>

              <input
              value={profileForm.lastName}
              onChange={e=>setProfileForm({...profileForm,lastName:e.target.value})}
              placeholder="Ex : Dupont"
              className={inputClass}/>
            </div>



            <div>
              <label className="text-sm text-gray-700 flex gap-1">
                <Phone className="w-4 h-4 text-violet-600"/>
                Téléphone
              </label>

              <input
              value={profileForm.phone}
              onChange={e=>setProfileForm({...profileForm,phone:e.target.value})}
              placeholder="Ex : +237 6XX XXX XXX"
              className={inputClass}/>
            </div>



            <div>
              <label className="text-sm text-gray-700 flex gap-1">
                <MapPin className="w-4 h-4 text-violet-600"/>
                Adresse
              </label>

              <input
              value={profileForm.address}
              onChange={e=>setProfileForm({...profileForm,address:e.target.value})}
              placeholder="Ex : Bafoussam"
              className={inputClass}/>
            </div>


          </div>



          {/* SPECIALITE */}

          <div>

            <label className="text-sm text-gray-700 flex gap-1">
              <Wrench className="w-4 h-4 text-violet-600"/>
              Spécialité
            </label>


            <select
            value={profileForm.specialty}
            onChange={e=>setProfileForm({...profileForm,specialty:e.target.value})}
            className={inputClass}>

              <option value="">
                Choisir une spécialité
              </option>

              {specialties.map(s=>
                <option key={s}>{s}</option>
              )}

            </select>

          </div>



          {/* COMPETENCES */}

          <div>

            <label className="text-sm text-gray-700 block mb-3">
              Compétences professionnelles
            </label>


            <div className="flex flex-wrap gap-2">

              {skillsList.map(skill=>(

                <button
                type="button"
                key={skill}
                onClick={()=>handleSkill(skill)}
                className={`px-3 py-2 rounded-xl text-sm border transition ${
                  profileForm.skills.includes(skill)
                  ?
                  "bg-violet-600 text-white border-violet-600"
                  :
                  "bg-white text-gray-700 border-violet-200 hover:bg-violet-50"
                }`}>

                  {skill}

                </button>

              ))}

            </div>

          </div>



          {/* DISPONIBILITE */}

          <div className="flex justify-between items-center border border-violet-100 rounded-xl p-4">

            <div>

              <p className="font-semibold text-gray-900">
                Disponible
              </p>

              <p className="text-xs text-gray-500">
                Accepter de nouvelles demandes
              </p>

            </div>


            <button
            type="button"
            onClick={()=>setProfileForm(f=>({...f,availability:!f.availability}))}
            className={`w-12 h-6 rounded-full ${
              profileForm.availability ? "bg-violet-600" : "bg-gray-300"
            }`}>

              <span className={`block w-5 h-5 bg-white rounded-full transition ${
                profileForm.availability ? "translate-x-6" : "translate-x-1"
              }`}/>

            </button>

          </div>



          <button
          disabled={savingProfile}
          className="w-full py-3 rounded-xl bg-violet-600 hover:bg-violet-500 text-white font-semibold transition">

            {savingProfile ? "Enregistrement..." : "Enregistrer"}

          </button>


        </form>


      </div>

    </div>
  );
}