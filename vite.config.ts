import {defineConfig} from 'vite';
import {roomMiddleware} from './server/rooms.mjs';
import {MotionRooms} from './server/motion-rooms.mjs';
const motion=new MotionRooms(),motionHttp=motion.middleware();
const attach=(server:any)=>server.httpServer?.on('upgrade',(req:any,socket:any,head:any)=>{if(new URL(req.url??'','http://localhost').pathname==='/api/boardverse/motion/socket')motion.attach(req,socket,head)});
export default defineConfig({root:'apps/web',publicDir:'../../assets',build:{outDir:'../../dist',emptyOutDir:true},server:{host:'0.0.0.0'},plugins:[{name:'boardverse-rooms',configureServer(server){server.middlewares.use(roomMiddleware());server.middlewares.use(motionHttp);attach(server)},configurePreviewServer(server){server.middlewares.use(roomMiddleware());server.middlewares.use(motionHttp);attach(server)}}]});
