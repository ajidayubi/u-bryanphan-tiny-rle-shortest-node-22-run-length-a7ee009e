f=require('fs');[x]=f.globSync('/input/*');f.writeFileSync(x.replace(/in/g,'out'),`${f.readFileSync(x)}`.replace(/.*\n/,'').replace(/(.)\1*/g,m=>m.length+m[0]))
