const EV_TYPES = {
  Clase:    {c:'#3b82f6',bg:'rgba(59,130,246,.12)',i:'📚'},
  Examen:   {c:'#ef4444',bg:'rgba(239,68,68,.12)', i:'📝'},
  Práctica: {c:'#10b981',bg:'rgba(16,185,129,.12)',i:'🔬'},
  Trabajo:  {c:'#f59e0b',bg:'rgba(245,158,11,.12)',i:'💼'},
  Reunión:  {c:'#8b5cf6',bg:'rgba(139,92,246,.12)',i:'🤝'},
  Otro:     {c:'#8898b8',bg:'rgba(136,152,184,.1)',i:'📌'},
};
const MONTHS=['Enero','Febrero','Marzo','Abril','Mayo','Junio','Julio','Agosto','Septiembre','Octubre','Noviembre','Diciembre'];
const TODAY='2026-05-25';

let events = [
  {id:1,title:'Reunión Equipo Nexora',type:'Reunión',date:'2026-05-25',time:'16:00',link:'https://teams.microsoft.com',notes:'Presentar avances del sprint'},
  {id:2,title:'Clase Ing. Software II',type:'Clase',date:'2026-05-26',time:'14:00',link:'https://meet.google.com/abc-def',notes:''},
  {id:3,title:'Práctica de Redes',type:'Práctica',date:'2026-05-27',time:'10:00',link:'',notes:'Lab B-204, traer laptop'},
  {id:4,title:'Clase Bases de Datos',type:'Clase',date:'2026-05-27',time:'08:00',link:'https://meet.google.com/xyz',notes:''},
  {id:5,title:'Examen Cálculo Diferencial',type:'Examen',date:'2026-05-28',time:'09:00',link:'',notes:'Traer calculadora científica. Repasar integrales.'},
  {id:6,title:'Entrega Proyecto Final IS-II',type:'Trabajo',date:'2026-06-03',time:'23:59',link:'',notes:'Subir al portal académico en ZIP'},
  {id:7,title:'Examen Física II',type:'Examen',date:'2026-06-05',time:'11:00',link:'',notes:'Lab C'},
  {id:8,title:'Práctica Lab Química',type:'Práctica',date:'2026-06-02',time:'14:00',link:'',notes:'Bata obligatoria'},
];

let grades = [
  {id:1,subject:'Ingeniería de Software II',minPass:60,
   parciales:[{name:'Parcial 1',weight:25,grade:87},{name:'Parcial 2',weight:25,grade:79},{name:'Proyecto',weight:30,grade:null},{name:'Final',weight:20,grade:null}]},
  {id:2,subject:'Cálculo Diferencial',minPass:70,
   parciales:[{name:'Parcial 1',weight:30,grade:65},{name:'Parcial 2',weight:30,grade:null},{name:'Tareas',weight:10,grade:92},{name:'Final',weight:30,grade:null}]},
  {id:3,subject:'Física II',minPass:60,
   parciales:[{name:'Lab',weight:20,grade:95},{name:'Teórico 1',weight:25,grade:73},{name:'Teórico 2',weight:25,grade:null},{name:'Final',weight:30,grade:null}]},
];

let pomSessions = [];
let currentUser = null;