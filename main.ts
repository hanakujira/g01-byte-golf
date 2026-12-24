F=require('fs'),E=process.env,I=E.MAKEFUN_INPUT_DIR||'/input',O=E.MAKEFUN_OUTPUT_DIR||'/output',N=F.readdirSync(I)[0],R=F.readFileSync(I+'/'+N,'utf8').slice(0,-1).split('\n')
C=s=>s.replace(/\d+/g,d=>d.padStart(99,0))
F.writeFileSync(O+'/'+N.slice(0,-2)+'out',R.map(s=>[s,C(s.split('\t')[1])]).sort(([,x],[,y])=>(x>y)-(x<y)).map(x=>x[0]).join('\n')+'\n')
