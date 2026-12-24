import a0 from './recovery-assets/castle.glb?url';
import a1 from './recovery-assets/gate.glb?url';
import a2 from './recovery-assets/oak.glb?url';
import a3 from './recovery-assets/jungle-scene.png?url';
import a4 from './recovery-assets/special.webp?url';
import a5 from './recovery-assets/temple.glb?url';
import a6 from './recovery-assets/palm.glb?url';
import a7 from './recovery-assets/metro.webp?url';
import a8 from './recovery-assets/monument.glb?url';
import a9 from './recovery-assets/world.webp?url';
import a10 from './recovery-assets/indonesia-scene.png?url';
import a11 from './recovery-assets/royal-scene.png?url';
import a12 from './recovery-assets/indonesia.webp?url';
import a13 from './recovery-assets/traditional-house.glb?url';
export const recoveryAssets:Record<string,string>={'castle.glb':a0,'gate.glb':a1,'oak.glb':a2,'jungle-scene.png':a3,'special.webp':a4,'temple.glb':a5,'palm.glb':a6,'metro.webp':a7,'monument.glb':a8,'world.webp':a9,'indonesia-scene.png':a10,'royal-scene.png':a11,'indonesia.webp':a12,'traditional-house.glb':a13};

const cityImports=import.meta.glob('./recovery-assets/cities/*/*.jpg',{eager:true,query:'?url',import:'default'}) as Record<string,string>;
for(const [path,url] of Object.entries(cityImports)){const parts=path.split('/');recoveryAssets['city/'+parts.at(-2)+'/'+parts.at(-1)]=url}
