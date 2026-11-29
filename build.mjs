import {mkdir,cp} from 'node:fs/promises';
await mkdir('public',{recursive:true});
for(const file of ['index.html','styles.css','script.js','config.js','admin.html','admin.css','admin.js','presentes.html','presentes.js','guests.html','guests.js','assets']) await cp(file,'public/'+file,{recursive:true});
