function authorized(request,env){return !!env.ADMIN_TOKEN && request.headers.get('Authorization')==='Bearer '+env.ADMIN_TOKEN}
export async function onRequest({request,env}){
 if(!authorized(request,env))return Response.json({error:'Não autorizado'},{status:401});
 if(!env.DB)return Response.json({error:'D1 não configurado'},{status:503});
 if(request.method==='GET'){const {results}=await env.DB.prepare('SELECT * FROM gifts ORDER BY name').all();return Response.json(results)}
 if(request.method==='POST'){let b;try{b=await request.json()}catch{return Response.json({error:'JSON inválido'},{status:400})}
 if(typeof b.name!=='string'||!b.name.trim()||!Number.isSafeInteger(b.cents)||b.cents<100||b.cents>10000000)return Response.json({error:'Dados inválidos'},{status:400});
 const id=typeof b.id==='string'&&b.id?b.id:crypto.randomUUID();
 await env.DB.prepare('INSERT INTO gifts(id,name,description,image,cents,active) VALUES(?,?,?,?,?,?) ON CONFLICT(id) DO UPDATE SET name=excluded.name,description=excluded.description,image=excluded.image,cents=excluded.cents,active=excluded.active').bind(id,b.name.trim().slice(0,150),String(b.description||'').slice(0,1000),String(b.image||'').slice(0,2000),b.cents,b.active===0?0:1).run();return Response.json({id});
 }return new Response(null,{status:405});
}
