import {defineConfig} from 'vite';
import {roomMiddleware} from './server/rooms.mjs';
export default defineConfig({root:'apps/web',publicDir:'../../assets',build:{outDir:'../../dist',emptyOutDir:true},server:{host:'0.0.0.0'},plugins:[{name:'boardverse-rooms',configureServer(server){server.middlewares.use(roomMiddleware())},configurePreviewServer(server){server.middlewares.use(roomMiddleware())}}]});
