let loginMode='login';
function setLoginTab(m){
  loginMode=m;
  document.querySelectorAll('.tab').forEach((t,i)=>{t.classList.toggle('active',(i===0&&m==='login')||(i===1&&m==='register'))});
  document.getElementById('reg-name-row').style.display=m==='register'?'':'none';
}
function doLogin(){
  const email=document.getElementById('login-email').value;
  const pass=document.getElementById('login-pass').value;
  const name=document.getElementById('reg-name').value;
  const err=document.getElementById('login-err');
  err.style.display='none';
  if(loginMode==='login'){
    if(!email||pass.length<4){err.textContent='Ingresa correo y contraseña';err.style.display='block';return;}
    currentUser={name:email==='demo@nexora.app'?'Héctor Rodriguez':email.split('@')[0],email,avatar:email.slice(0,2).toUpperCase()};
  } else {
    if(!name||!email||pass.length<6){err.textContent='Completa todos los campos (contraseña mínimo 6 chars)';err.style.display='block';return;}
    currentUser={name,email,avatar:name.split(' ').map(w=>w[0]).join('').slice(0,2).toUpperCase()};
  }
  document.getElementById('login-screen').style.display='none';
  document.getElementById('app').style.display='flex';
  document.getElementById('user-name').textContent=currentUser.name;
  document.getElementById('user-email').textContent=currentUser.email;
  document.getElementById('user-avatar').textContent=currentUser.avatar;
  const h=new Date().getHours();
  const greet=h<12?'Buenos días':h<18?'Buenas tardes':'Buenas noches';
  document.getElementById('dash-greeting').textContent=`${greet}, ${currentUser.name.split(' ')[0]} 👋`;
  initApp();
}
function doLogout(){
  document.getElementById('login-screen').style.display='flex';
  document.getElementById('app').style.display='none';
  document.getElementById('login-err').style.display='none';
}