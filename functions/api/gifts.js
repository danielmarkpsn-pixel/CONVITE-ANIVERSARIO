export async function onRequestGet({env}) {
 if(!env.DB)return Response.json({error:'Banco ainda não configurado'},{status:503});
 const {results}=await env.DB.prepare('SELECT id,name,description,image,cents FROM gifts WHERE active=1 ORDER BY name').all();
 return Response.json(results,{headers:{'Cache-Control':'no-store'}});
}
