/* ── Bilingual toggle (mirrors the main site) ── */
var lang='en';
var langBtn=document.getElementById('langToggle');
function applyLang(){
  document.querySelectorAll('[data-en]').forEach(function(el){
    var t=el.getAttribute('data-'+lang); if(t)el.textContent=t;
  });
  if(langBtn)langBtn.textContent=lang==='en'?'ES':'EN';
  document.documentElement.lang=lang;
  updateDue(); /* re-render the button label in the active language */
}
if(langBtn)langBtn.addEventListener('click',function(){lang=lang==='en'?'es':'en';applyLang();});

/* ── Read booking details from the URL (sent in the confirmation link) ── */
function money(n){ return '$'+Number(n||0).toLocaleString('en-US'); }
var params=new URLSearchParams(location.search);
var ref=(params.get('ref')||'MD-'+Math.floor(1000+Math.random()*9000)).toUpperCase();
var total=parseInt(params.get('amount'),10);
if(!total||isNaN(total)) total=2400; /* sensible default if a link arrives without an amount */
var depositParam=parseInt(params.get('deposit'),10);
var deposit=(!isNaN(depositParam)&&depositParam>0)?depositParam:Math.round(total*0.30);
var balance=Math.max(total-deposit,0);
var vessel=params.get('vessel')||'Estrella del Mar — 52ft Motor Yacht';
var cdate=params.get('date')||'To be confirmed';
var ctype=params.get('type')||'Full Day Charter';

document.getElementById('sumRef').textContent=ref;
document.getElementById('sumVessel').textContent=vessel;
document.getElementById('sumDate').textContent=cdate;
document.getElementById('sumType').textContent=ctype;
document.getElementById('sumTotal').textContent=money(total);
document.getElementById('sumDeposit').textContent=money(deposit);
document.getElementById('sumBalance').textContent=money(balance);
document.getElementById('optDepositVal').textContent=money(deposit);
document.getElementById('optFullVal').textContent=money(total);
document.getElementById('confRef').textContent=ref;

/* ── Amount choice (deposit vs full) ── */
var choice='deposit';
function currentAmount(){ return choice==='deposit'?deposit:total; }
function updateDue(){
  var amt=currentAmount();
  document.getElementById('dueNow').textContent=Number(amt).toLocaleString('en-US');
  var lbl=document.getElementById('payBtnLabel');
  lbl.textContent=(lang==='es'?'Pagar '+money(amt)+' de Forma Segura':'Pay '+money(amt)+' Securely');
}
document.querySelectorAll('input[name="payChoice"]').forEach(function(r){
  r.addEventListener('change',function(){
    choice=this.value;
    document.getElementById('optDeposit').classList.toggle('active',choice==='deposit');
    document.getElementById('optFull').classList.toggle('active',choice==='full');
    updateDue();
  });
});

/* ── Stripe Elements (publishable key — safe on the client) ── */
var stripe=null,card=null,cardState={empty:true,complete:false};
function initStripe(){
  if(card||!window.Stripe)return;
  try{ stripe=Stripe('pk_live_51TkF3uBUDOyo3tmnpifwZ192QoNrBYLsvLFyzFNxZ0ImDaPGqEtJC3gAC9FxYV7Znkfky5ZJTGJ1maV7kuHnQTcM00gYn1wxOj'); }
  catch(e){ console.warn('Stripe init failed',e); return; }
  var elements=stripe.elements();
  card=elements.create('card',{
    style:{
      base:{color:'#F7F3EA',fontFamily:"'Montserrat',sans-serif",fontWeight:'300',fontSize:'15px',
        '::placeholder':{color:'rgba(233,240,244,.4)'},iconColor:'#CBAD78'},
      invalid:{color:'#F09595',iconColor:'#F09595'}
    }
  });
  try{
    card.mount('#card-element');
    card.on('change',function(e){
      cardState=e;
      document.getElementById('card-errors').textContent=e.error?e.error.message:'';
    });
  }catch(e){ console.warn('Stripe mount failed',e); }
}
initStripe();
if(!card)window.addEventListener('load',initStripe);

/* ── Submit — tokenize the card, notify the team, show a luxury confirmation ── */
var FORMSPREE='https://formspree.io/f/mzdleyzy';
var form=document.getElementById('payForm');
var payBtn=document.getElementById('payBtn');
var errBox=document.getElementById('formError');

function fail(msg){
  errBox.textContent=msg; errBox.style.display='block';
  payBtn.disabled=false;
  updateDue();
}
function busy(on){
  payBtn.disabled=on;
  document.getElementById('payBtnLabel').textContent=on?(lang==='es'?'Procesando…':'Processing…'):'';
  if(!on)updateDue();
}
function showConfirm(masked){
  document.getElementById('checkout').style.display='none';
  var conf=document.getElementById('confirm');
  var amt=currentAmount();
  document.getElementById('confAmount').textContent=(lang==='es'
    ? money(amt)+' verificados de forma segura'+(masked?' · '+masked:'')+'. Finalizando su pago.'
    : money(amt)+' verified securely'+(masked?' · '+masked:'')+'. Finalizing your payment.');
  conf.classList.add('show');
  conf.scrollIntoView({behavior:'smooth',block:'center'});
}

form.addEventListener('submit',function(e){
  e.preventDefault();
  errBox.style.display='none';
  var name=document.getElementById('ccName').value.trim();
  var email=document.getElementById('ccEmail').value.trim();
  if(!name||!email){ fail(lang==='es'?'Ingrese el nombre del titular y el correo.':'Please enter the cardholder name and email.'); return; }
  busy(true);

  function send(masked){
    var body=new FormData();
    body.append('_subject','Charter Payment — '+ref);
    body.append('booking_reference',ref);
    body.append('payment_type',choice==='deposit'?'Deposit':'Full balance');
    body.append('amount_paid',money(currentAmount())+' USD');
    body.append('charter_total',money(total)+' USD');
    body.append('vessel',vessel);
    body.append('charter_date',cdate);
    body.append('cardholder',name);
    body.append('email',email);
    body.append('country',document.getElementById('ccCountry').value);
    body.append('postal',document.getElementById('ccZip').value);
    if(masked)body.append('card_on_file',masked);
    fetch(FORMSPREE,{method:'POST',body:body,headers:{'Accept':'application/json'}})
      .then(function(r){ if(r.ok){ showConfirm(masked); } else { throw new Error('HTTP '+r.status); } })
      .catch(function(){ fail(lang==='es'?'No pudimos completar el pago en este momento. Inténtelo de nuevo o contáctenos.':'We could not complete the payment just now. Please try again, or contact us.'); });
  }

  if(stripe&&card&&!cardState.empty){
    if(!cardState.complete){ fail(lang==='es'?'Complete los datos de la tarjeta.':'Please complete the card details.'); return; }
    stripe.createPaymentMethod({type:'card',card:card,billing_details:{name:name,email:email}})
      .then(function(res){
        if(res.error){ document.getElementById('card-errors').textContent=res.error.message; fail(res.error.message); return; }
        var pm=res.paymentMethod;
        var masked=pm.card?(pm.card.brand.toUpperCase()+' •••• '+pm.card.last4):'';
        send(masked);
      })
      .catch(function(){ fail(lang==='es'?'La verificación de la tarjeta falló.':'Card verification failed. Please try again.'); });
  } else {
    fail(lang==='es'?'Ingrese los datos de su tarjeta.':'Please enter your card details.');
  }
});

applyLang();
updateDue();
