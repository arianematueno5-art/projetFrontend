import { Outlet, useNavigate, useLocation } from "react-router-dom";
import {
  ClipboardList,
  LogOut,
  Bell,
  User,
  LayoutDashboard,
  Wrench,
  MessageSquare,
} from "lucide-react";

import { useAuth } from "../../context/AuthContext";


const NAV_ITEMS = [
  {
    path: "/technician",
    label: "Tableau de bord",
    icon: LayoutDashboard,
  },
  {
    path: "/technician/requests",
    label: "Demandes disponibles",
    icon: Bell,
  },
  {
    path: "/technician/interventions",
    label: "Mes interventions",
    icon: ClipboardList,
  },
  {
    path: "/technician/messages",
    label: "Messagerie",
    icon: MessageSquare,
  },
  {
    path: "/technician/profile",
    label: "Mon profil",
    icon: User,
  },
];


function TechnicianLayout() {

  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();


  const initials = user?.firstName
    ? (
        user.firstName[0] +
        (user.lastName?.[0] ?? "")
      ).toUpperCase()
    : "?";


  return (

    <div className="min-h-screen flex bg-[#0a0e27] text-white">


      {/* GLOW */}
      <div className="
        fixed top-0 right-0
        w-96 h-96
        bg-violet-500/10
        rounded-full
        blur-3xl
        pointer-events-none
      "/>


      <div className="
        fixed bottom-0 left-0
        w-96 h-96
        bg-purple-500/8
        rounded-full
        blur-3xl
        pointer-events-none
      "/>



      {/* SIDEBAR */}

      <aside className="
        w-60
        shrink-0
        flex
        flex-col
        bg-white/5
        backdrop-blur-xl
        border-r
        border-white/10
        relative
        z-10
        sticky
        top-0
        h-screen
      ">



        {/* LOGO */}

        <div className="
          flex items-center gap-3
          px-5 py-5
          border-b border-white/10
        ">

          <div className="
            w-9 h-9
            rounded-xl
            bg-gradient-to-br
            from-violet-600
            to-purple-600
            flex items-center justify-center
          ">

            <Wrench className="w-4 h-4 text-white"/>

          </div>


          <div>

            <h1 className="text-xl font-bold">

              <span className="text-violet-400">
                Tech
              </span>

              <span className="text-white">
                Home
              </span>

            </h1>


            <p className="
              text-[10px]
              text-violet-400
              uppercase
              tracking-widest
            ">
              Technicien
            </p>

          </div>

        </div>



        {/* MENU */}

        <nav className="flex-1 p-3 space-y-1 overflow-y-auto">


          {NAV_ITEMS.map(({path,label,icon:Icon})=>{


            const active =
              location.pathname === path;



            return (

              <button

                key={path}

                onClick={()=>navigate(path)}

                className={`
                  w-full
                  flex
                  items-center
                  gap-3
                  px-3
                  py-2.5
                  rounded-xl
                  text-sm
                  font-medium
                  transition-all
                  text-left

                  ${
                    active

                    ?

                    "bg-gradient-to-r from-violet-600/25 to-purple-600/15 text-violet-300 border border-violet-500/20"

                    :

                    "text-gray-400 hover:bg-white/5 hover:text-white border border-transparent"
                  }

                `}
              >


                <Icon className={`
                  w-4 h-4

                  ${
                    active
                    ?
                    "text-violet-400"
                    :
                    ""
                  }

                `}/>


                {label}


              </button>

            );


          })}


        </nav>





        {/* USER */}

        <div className="
          p-3
          border-t
          border-white/10
          space-y-2
          shrink-0
        ">


          <div className="
            flex
            items-center
            gap-3
            px-3
            py-2.5
            rounded-xl
            bg-white/5
          ">


            <div className="
              w-8 h-8
              rounded-full
              bg-gradient-to-br
              from-violet-600
              to-purple-600
              flex
              items-center
              justify-center
              text-xs
              font-bold
            ">

              {initials}

            </div>


            <div>

              <p className="
                text-xs
                font-semibold
              ">

                {user?.firstName} {user?.lastName}

              </p>


              <p className="
                text-[10px]
                text-violet-400
              ">
                Technicien
              </p>


            </div>


          </div>





          <button

            onClick={()=>{

              logout();

              navigate("/login");

            }}

            className="
              w-full
              flex
              items-center
              gap-2
              px-3
              py-2
              rounded-lg
              text-sm
              text-gray-400
              hover:bg-red-500/10
              hover:text-red-400
              transition
            "
          >

            <LogOut className="w-4 h-4"/>

            Déconnexion


          </button>



        </div>


      </aside>




      {/* PAGE */}

      <main className="
        flex-1
        overflow-auto
        relative
        z-10
        bg-gradient-to-br
        from-white
        via-violet-50
        to-white
      ">
        <Outlet />
      </main>
    </div>
  );
}
export default TechnicianLayout;
