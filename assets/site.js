{
/* mobile menu */
const mb=document.getElementById('menuBtn'),bar=document.getElementById('bar');
if(mb&&bar)mb.addEventListener('click',()=>{const o=bar.classList.toggle('open');mb.setAttribute('aria-expanded',o);mb.setAttribute('aria-label',o?'Close menu':'Open menu')});

/* hero video: respect reduced motion */
const hv=document.getElementById('heroVideo');
if(hv&&window.matchMedia('(prefers-reduced-motion: reduce)').matches){hv.removeAttribute('autoplay');hv.pause();}

/* hide broken photos so the coloured fallback shows */
document.querySelectorAll('.ph img').forEach(i=>{const f=()=>i.style.visibility='hidden';if(i.complete&&!i.naturalWidth)f();else i.addEventListener('error',f)});

/* moving strip: repeat items once for a seamless loop */
const tr=document.getElementById('track');
if(tr)tr.insertAdjacentHTML('beforeend',tr.innerHTML.replace(/<span>/g,'<span aria-hidden="true">'));

/* service from ?service= link */
const sel=document.getElementById('f-svc');
if(sel){const q=new URLSearchParams(location.search).get('service');if(q){const o=[...sel.options].find(o=>o.textContent===q);if(o)sel.value=o.value}}

/* enquiry form: FormSubmit to support@eartheyein.com, email fallback */
const form=document.getElementById('form');
if(form){
 const st=document.getElementById('status'),btn=document.getElementById('send');
 form.addEventListener('submit',async e=>{
  e.preventDefault();
  const v=id=>(document.getElementById(id)||{value:''}).value.trim();
  const name=v('f-name'),email=v('f-email'),msg=v('f-msg');
  st.className='';
  if(!name||!email||!msg||!/^\S+@\S+\.\S+$/.test(email)){st.className='err';st.textContent='Please add your name, a valid email and a few words about your project.';return}
  btn.disabled=true;btn.textContent='Sending…';
  const data={name,email,phone:v('f-phone'),organisation:v('f-org'),country:v('f-country'),enquiry:v('f-svc'),message:msg,_subject:'Website enquiry: '+v('f-svc'),_template:'table',_captcha:'false',_honey:form._honey.value};
  try{
   const r=await fetch('https://formsubmit.co/ajax/support@eartheyein.com',{method:'POST',headers:{'Content-Type':'application/json',Accept:'application/json'},body:JSON.stringify(data)});
   const j=await r.json().catch(()=>({}));
   if(!r.ok||String(j.success)==='false')throw 0;
   form.reset();st.className='ok';st.textContent='Thank you. Your enquiry has reached us and we will be in touch soon.';
  }catch(_){
   const body=encodeURIComponent(`Name: ${name}\nEmail: ${email}\nPhone: ${data.phone}\nOrganisation: ${data.organisation}\nCountry: ${data.country}\nEnquiry: ${data.enquiry}\n\n${msg}`);
   st.className='err';
   st.innerHTML='The form could not send from here. Please <a href="mailto:support@eartheyein.com?subject='+encodeURIComponent(data._subject)+'&body='+body+'">email your enquiry</a> to support@eartheyein.com, or call +91 88999 93952.';
  }
  btn.disabled=false;btn.textContent='Send enquiry';
 });
}
}
