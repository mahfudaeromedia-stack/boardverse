import {defineConfig} from 'vite';
import {writeBuildCache} from './server/build-cache.mjs';
import {roomMiddleware} from './server/rooms.mjs';
import {MotionRooms} from './server/motion-rooms.mjs';
import {ClassicRooms} from './server/classic-rooms.mjs';
import {ConsoleRooms} from './server/console-rooms.mjs';
const motion=new MotionRooms(),classic=new ClassicRooms(),consoleRooms=new ConsoleRooms();
export default defineConfig({root:'apps/web',publicDir:'../../assets',build:{outDir:'../../dist',emptyOutDir:true},server:{host:'0.0.0.0'},plugins:[{name:'playverse-build-cache',writeBundle(options){writeBuildCache(options.dir)}},{name:'boardverse-rooms',configureServer(server){server.middlewares.use(consoleRooms.middleware());server.middlewares.use(classic.middleware());server.middlewares.use(motion.middleware());server.middlewares.use(roomMiddleware());server.httpServer?.on('upgrade',(request:any,socket:any,head:any)=>{if(new URL(request.url??'','http://localhost').pathname==='/api/boardverse/motion/socket')motion.attach(request,socket,head)})},configurePreviewServer(server){server.middlewares.use(consoleRooms.middleware());server.middlewares.use(classic.middleware());server.middlewares.use(motion.middleware());server.middlewares.use(roomMiddleware())}}]});
