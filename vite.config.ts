import {defineConfig} from 'vite';
export default defineConfig({root:'apps/web',publicDir:'../../assets',build:{outDir:'../../dist',emptyOutDir:true},server:{host:'0.0.0.0'}});
