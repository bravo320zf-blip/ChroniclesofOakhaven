import fitz, json
from pathlib import Path
book=json.loads(Path("data/eighth_bell.js").read_text(encoding="utf8").split(" = ",1)[1].strip().rstrip(";"))
doc=fitz.open()
font=fitz.Font(fontfile="C:/Windows/Fonts/georgia.ttf")
ink=(.15,.115,.085)
rust=(.51,.20,.11)
brass=(.68,.48,.24)
green=(.125,.245,.215)
places=['Oakhaven Village','Crown Reach','Greyhaven Port','Blackwater','Sylvanor','Ironhammer Citadel','Aetheris','Northwater Cove','Frostfall Citadel','Oakhaven Village']
def wrap(body,size,width=466):
 out=[]
 for para in body.split("\n\n"):
  lines=[]
  for word in para.split():
   if not lines or font.text_length(lines[-1]+" "+word,fontsize=size)>width:lines.append(word)
   else:lines[-1]+=" "+word
  out.append(lines)
 return out
for i,ch in enumerate(book):
 p=doc.new_page(width=612,height=810)
 p.draw_rect(p.rect,color=None,fill=(.986,.967,.906))
 for key,suffix in [('Serif',''),('Italic','i'),('Bold','b')]:
  p.insert_font(fontname=key,fontfile="C:/Windows/Fonts/georgia"+suffix+".ttf")
 def txt(x,y,t,size=11,color=ink,f="Serif"):
  p.insert_text((x,y),t,fontsize=size,fontname=f,color=color)
 txt(73,41,"C H R O N I C L E S   O F   O A K H A V E N",8,green,'Bold')
 txt(452,41,"The Eighth Bell",11,rust,'Italic')
 p.draw_line((73,54),(539,54),width=.7,color=brass)
 for j in range(7):
  p.draw_circle((281+j*8,54),2.45,color=brass,fill=green if j<min(i,7) else (.986,.967,.906),width=.55)
 txt(73,99,ch["title"],24,green,'Bold')
 txt(73,121,places[i],11,rust,'Italic')
 y=155
 size=12
 while size>9:
  paras=wrap(ch['body'],size)
  height=(sum(map(len,paras))-1)*size*1.36+(len(paras)-1)*6
  if height<586:break
  size-=.1
 for para in paras:
  for line in para:
   txt(73,y,line,size)
   y+=size*1.36
  y+=6

 p.draw_line((73,759),(539,759),width=.6,color=brass)
 txt(73,781,"N O R T A R I A     /     A   F E R R Y   T A L E",8,green,'Bold')
 txt(492,781,"%03d / 100"%(i+1),10,rust)
import subprocess
source = """global.window=global;for(const f of ['js/registry','data/quests/core_quests','data/quests/expansion_frontier_quests','data/maps/nortaria_world_graph','data/maps/nortaria_society','js/nortaria_society','data/maps/world_sagas'])require('./'+f);
const O=OAKHAVEN;
console.log(JSON.stringify(O.Sagas.chapters.map((c,i)=>({...c,arc:O.Sagas.books[Math.floor(i/10)],town:O.Society.town(c.place).name,h:O.Society.house(c.patron),target:c.goal.startsWith('visit:')?O.Society.town(c.goal.split(':')[1]).name:O.quests[c.goal.split(':')[1]]?.title}))))"""
cases=json.loads(subprocess.check_output(['node','-e',source]))
toc=[[1,'The Eighth Bell',1]]+[[2,c['title'],i+1] for i,c in enumerate(book)]
def flow(body,y,size=15,width=466,x=73,color=ink,face='Serif'):
 for block in wrap(body,size,width):
  for line in block:
   txt(x,y,line,size,color,face)
   y+=size*1.42
  y+=6
 return y
def fit(t,width,sz):
 while font.text_length(t,fontsize=sz)*1.12>width:sz-=.5
 return sz
for i,c in enumerate(cases):
 first=11+3*i
 if i%10==0:toc.append([1,c['arc'],first])
 toc.append([2,c['title'],first])
 for k in range(3):
  p=doc.new_page(width=612,height=810)
  p.draw_rect(p.rect,color=None,fill=(.986,.967,.906))
  for key,suffix in [('Serif',''),('Italic','i'),('Bold','b')]:
   p.insert_font(fontname=key,fontfile="C:/Windows/Fonts/georgia"+suffix+".ttf")
  accent=[green,rust,(.22,.25,.39)][i//10]
  txt(73,42,"C H R O N I C L E S   O F   O A K H A V E N",8,accent,"Bold")
  txt(396,42,c["arc"],12,accent,"Italic")
  p.draw_line((73,56),(539,56),color=brass,width=.7)
  for j in range(10):
   p.draw_circle((254+11*j,56),2.7,color=brass,fill=accent if j<=i%10 else (.986,.967,.906),width=.55)
  label=["THE CASE","PRIMARY RECORD","POSSIBLE FUTURES"][k]
  txt(73,98,"CHAPTER  %02d     /     "%(i%10+1)+label,10,rust,'Bold')
  title=[c['title'],c['source'],c['title']][k]
  txt(73,144,title,fit(title,467,26),accent,"Bold")
  txt(73,175,c["town"]+"    /    "+c['h']['name'],13,ink,"Italic")
  if k==0:
   y=flow(c["scene"],225,16)
   assert y<566,(i,y)
   p.draw_line((73,573),(539,573),color=brass,width=.6)
   p.insert_image(fitz.Rect(73,606,157,690),filename=c['h']['art'])
   txt(178,620,"FACTION CONTACT",9,rust,'Bold')
   txt(178,646,c['h']['leader'],17,accent,'Bold')
   y=flow('“'+c['h']['motto']+'”',673,12,351,178)
  elif k==1:
   y=flow(c['evidence'],226,15,446,88)
   p.draw_line((73,207),(73,y-15),color=brass,width=2)
   y=max(494,y+25)
   txt(73,y,"ARCHIVIST’S NOTE",10,rust,"Bold")
   y=flow(c["note"],y+29,13.5)
   t=c['goal'].split(':')
   goal={"visit":"Collect testimony in "+str(c.get("target")),"quest":str(c.get("target")),"battle":"Win "+t[-1]+" battles for the escort","aid":"Fund a kitchen, help a traveler or settle a local need"}[t[0]]
   txt(73,y+18,"FIELD OBJECTIVE",10,rust,"Bold")
   y=flow(goal,y+44,13)
  else:
   y=215
   for n,(label,outcome,hook) in enumerate(c["paths"]):
    txt(73,y,("I     " if n==0 else "II    ")+label,fit(label,430,17),accent,"Bold")
    y=flow(outcome,y+33,14)
    y=flow("Petition   /   "+hook,y+5,12,460,73,rust,"Italic")
    if not n:
     p.draw_line((73,y+8),(539,y+8),color=brass,width=.6)
     y+=46
   txt(73,737,"The account records one outcome. The other remains a possibility in this archive.",11,accent,"Italic")
   assert y<734,(i,y)
  assert y<756,(i,k,y)
  p.draw_line((73,759),(539,759),width=.6,color=brass)
  txt(73,781,"N O R T A R I A     /     T H E   T H R E E   S H O R E S",8,accent,'Bold')
  txt(492,781,"%03d / 100"%(first+k),10,rust)
doc.set_toc(toc)
doc.set_metadata({'title':'The Three Shores • A World History of Nortaria','author':'Chronicles of Oakhaven'})
doc.subset_fonts()
dest="docs/Nortaria-The-Three-Shores.pdf"
doc.save(dest,garbage=4,deflate=True)
doc.close()
pdf=fitz.open(dest)
assert len(pdf)==100
def norm(text):return ' '.join(text.replace(chr(173),'-').split())
for i,p in enumerate(pdf):
 text=norm(p.get_text())
 if i<10:expected=[book[i]['body']]
 else:
  c=cases[(i-10)//3]
  expected=[[c['scene']],[c['evidence'],c['note']],[s for path in c['paths'] for s in path]][(i-10)%3]
 for value in expected: assert norm(value) in text,(i,value[:32])
print("Verified 100 pages and",sum(len(p.get_text().split()) for p in pdf),"words including headings and folios.")
