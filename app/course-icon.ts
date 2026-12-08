import {Compass, Globe2, Landmark, Languages} from 'lucide-react';

const icons={Compass,Globe2,Landmark,Languages};

export function courseIcon(name?:string){
 return icons[name as keyof typeof icons]??Globe2;
}
