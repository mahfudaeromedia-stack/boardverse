import http from 'node:http';
import {readFile,stat} from 'node:fs/promises';
import {resolve,extname,sep} from 'node:path';
import {fileURLToPath} from 'node:url';
import {roomMiddleware} from './rooms.mjs';
import {MotionRooms} from './motion-rooms.mjs';
const root=fileURLToPath(new URL('../dist/',import.meta.url)),api=roomMiddleware(),mime={'.html':'text/html; charset=utf-8','.js':'text/javascript; charset=utf-8','.css':'text/css; charset=utf-8','.png':'image/png','.jpg':'image/jpeg','.webp':'image/webp','.woff2':'font/woff2','.mp3':'audio/mpeg','.wasm':'application/wasm','.glb':'model/gltf-binary','.json':'application/json','.svg':'image/svg+xml','.ico':'image/x-icon'};
const port=Number(process.env.PORT)||5173,motion=new MotionRooms(),motionApi=motion.middleware(),server=http.createServer((req,res)=>motionApi(req,res,()=>api(req,res,async()=>{try{const pathname=decodeURIComponent(new URL(req.url,'http://localhost').pathname);let file=resolve(root,'.'+pathname);if(file!==resolve(root)&&!file.startsWith(resolve(root)+sep)){res.writeHead(403);return res.end()}if((await stat(file).catch(()=>null))?.isFile()!==true)file=resolve(root,'index.html');const bytes=await readFile(file);res.writeHead(200,{'Content-Type':mime[extname(file)]??'application/octet-stream','Cache-Control':file.includes('/assets/')?'public,max-age=31536000,immutable':'no-cache','X-Content-Type-Options':'nosniff'});res.end(bytes)}catch{res.writeHead(404);res.end('Build aplikasi terlebih dahulu.') }})));
server.on('upgrade',(req,socket,head)=>{if(motion.attach(req,socket,head))return;socket.destroy()});server.listen(port,'0.0.0.0',()=>console.log('Playverse running on port '+port));
