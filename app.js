const notes=[['Employees often ask similar IT questions. When a case needs a technician, repeating the whole conversation slows the handoff.','I connected React to a FastAPI backend. It retrieves relevant passages from ChromaDB and sends them to a language model through Groq. MySQL stores the ticket history.','Low confidence or a user request triggers escalation. Staff can review a summary, filter tickets needing help and see satisfaction ratings.'],['Freelancers have to search through unrelated listings to find work.','I built the Laravel backend and database to connect clients, job posts and proposals. The platform compares required skills with freelancer profiles when a job is posted.','Matching freelancers receive an email and can submit a proposal for the client to review.'],['Travelers often know what they want before they know which filters to set.','I used Python and Flask to extract location, price and rating constraints from a search phrase.','For “hotels in Medina under 500 SAR”, the app limits the search to Medina and excludes hotels priced at 500 SAR or more.']]
function show(n){document.querySelector('#detail').innerHTML='<h3>'+document.querySelectorAll('article h3')[n].textContent+'</h3><br>'+notes[n].map((v,j)=>'<small>'+['Problem','Implementation','User flow'][j]+'</small><p>'+v+'</p>').join('');const panel=document.querySelector('#projectNotes');panel.showModal();panel.scrollTop=0}
const c=document.querySelector('canvas'),ctx=c.getContext('2d'),{cos,sin,PI}=Math
function paint(time=0){
let w=c.width=c.clientWidth*1.5,h=c.height=c.clientHeight*1.5,r=Math.min(w*.32,h*.41),t=time*.00022
ctx.translate(w*.59,h*.49)
ctx.globalCompositeOperation='lighter'
for(let j=0;j<116;j++){
let v=j/116*PI*2
ctx.beginPath()
for(let k=0;k<=360;k++){
let u=k*PI/180,q=u*3+v+t,R=r*(.75+.22*cos(q)+.085*sin(2*u+t)),x=R*cos(u),y=R*sin(u)*.75+r*.32*sin(q),a=-.64
ctx.lineTo(x*cos(a)-y*sin(a),x*sin(a)+y*cos(a))
}
ctx.strokeStyle='rgba('+Math.floor(68+35*sin(v))+',133,255,'+(.19+.15*cos(v))+')';ctx.lineWidth=1.35;ctx.stroke()
}}
paint()
if(!matchMedia('(prefers-reduced-motion: reduce)').matches){let last=0;function loop(t){if(t-last>65&&scrollY<c.clientHeight){paint(t);last=t}requestAnimationFrame(loop)}requestAnimationFrame(loop)}
window.onresize=()=>paint()
notes.push(['Students need to find available books and staff need to track loans.','I built student and administrator views backed by PHP and MySQL.','Students search the catalog and borrow books. Administrators review outstanding loans, manage inventory and update accounts.'],['Clinic reception involves repeated patient messages.','I connected a Telegram bot to an n8n Cloud workflow for a dental receptionist prototype.','A patient sends a message in Telegram. The workflow processes the request and returns a response in the same conversation.'],['Game catalogs need to stay easy to browse on small screens.','I built two storefronts with responsive HTML and CSS layouts and interactive controls in jQuery.','Visitors browse games and open a product page to review the details.'])
const shots=[['12-dashboard','IT dashboard'],['04-chat-arabic','AI chat in Arabic'],['11-live-support','Live support & attachments'],['14-resolved','AI summaries & reports']]
let current=0
const viewer=document.querySelector('#viewer')
function slide(step){
current=(current+step+shots.length)%shots.length
const [file,title]=shots[current]
document.querySelectorAll('#zoom img,#viewer img').forEach(img=>{img.src=file+'.webp';img.alt=title})
document.querySelectorAll('.controls span').forEach(el=>el.textContent=(current+1)+' / 4 · '+title)
}
slide(0)
document.querySelector('#zoom').onclick=()=>viewer.showModal()
viewer.onkeydown=e=>{if(e.key==='ArrowRight')slide(1);if(e.key==='ArrowLeft')slide(-1)}
