import {useEffect,useRef,useState} from "react";
import {Send,User,Wrench,Loader2} from "lucide-react";
import {useAuth} from "../context/AuthContext";

export default function MessageThread({requestId,fetchMessagesFn,sendMessageFn}){
const {user}=useAuth();
const [messages,setMessages]=useState([]);
const [text,setText]=useState("");
const [loading,setLoading]=useState(true);
const [sending,setSending]=useState(false);
const bottomRef=useRef(null);

const load=async()=>{
try{
const data=await fetchMessagesFn(requestId);
setMessages(Array.isArray(data)?data:[]);
}catch(e){console.error(e);}
finally{setLoading(false);}
};

useEffect(()=>{
load();
const interval=setInterval(load,5000);
return ()=>clearInterval(interval);
},[requestId]);

useEffect(()=>{
bottomRef.current?.scrollIntoView({behavior:"smooth"});
},[messages]);

const handleSend=async(e)=>{
e.preventDefault();
if(!text.trim()) return;
setSending(true);
try{
const newMsg=await sendMessageFn(requestId,text.trim());
setMessages(prev=>[...prev,newMsg]);
setText("");
}catch(e){console.error(e);}
finally{setSending(false);}
};

return (
<div className="bg-white border border-violet-100 rounded-3xl p-6 shadow-sm flex flex-col h-[500px]">

<h3 className="font-semibold text-gray-900 mb-4">Messages</h3>

<div className="flex-1 overflow-y-auto space-y-3 pr-2">

{loading?
<div className="flex justify-center py-10"><Loader2 className="w-6 h-6 text-violet-600 animate-spin"/></div>
:messages.length===0?
<p className="text-sm text-gray-400 text-center py-10">Aucun message pour l'instant. Démarrez la conversation.</p>
:messages.map(msg=>{
const isMine=msg.sender_id===user?.id;
return (
<div key={msg.id} className={`flex ${isMine?"justify-end":"justify-start"}`}>
<div className={`max-w-[75%] rounded-2xl px-4 py-2 ${isMine?"bg-violet-600 text-white":"bg-gray-100 text-gray-900"}`}>
<div className="flex items-center gap-1 mb-1 opacity-70 text-[10px] font-semibold uppercase tracking-wide">
{msg.sender_role==="TECHNICIAN"?<Wrench className="w-3 h-3"/>:<User className="w-3 h-3"/>}
{isMine?"Vous":msg.sender_name||"Correspondant"}
</div>
<p className="text-sm">{msg.content}</p>
<p className={`text-[10px] mt-1 ${isMine?"text-violet-200":"text-gray-400"}`}>{new Date(msg.created_at).toLocaleTimeString("fr-FR",{hour:"2-digit",minute:"2-digit"})}</p>
</div>
</div>
);
})}
<div ref={bottomRef}/>
</div>

<form onSubmit={handleSend} className="flex items-center gap-2 mt-4 pt-4 border-t border-gray-100">
<input
value={text}
onChange={e=>setText(e.target.value)}
placeholder="Écrire un message..."
className="flex-1 bg-gray-50 border border-gray-200 rounded-full px-4 py-2 text-sm focus:outline-none focus:border-violet-400"
/>
<button type="submit" disabled={sending||!text.trim()} className="w-10 h-10 rounded-full bg-violet-600 hover:bg-violet-700 disabled:opacity-40 text-white flex items-center justify-center transition">
{sending?<Loader2 className="w-4 h-4 animate-spin"/>:<Send className="w-4 h-4"/>}
</button>
</form>

</div>
);
}