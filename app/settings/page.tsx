import Link from 'next/link';
import {ArrowLeft} from 'lucide-react';
import {getChatGPTUser,chatGPTSignInPath} from '../chatgpt-auth';
import {getProfileSharing} from '../../lib/live-presence';
import {one} from '../../lib/quiz-service';
import {profilePhotoUrl} from '../../lib/profile-images';
import SettingsPanel from './settings-panel';

export const dynamic='force-dynamic';
export const metadata={title:'Settings · Atlas',robots:{index:false,follow:false}};

export default async function SettingsPage(){
 const user=await getChatGPTUser();
 const [sharing,profile]=user?await Promise.all([getProfileSharing(user.userId),one('SELECT name,avatar,photo_key FROM profiles WHERE user_id=?',user.userId)]):[null,null];
 return <main className="atlas-extra-page">
  <nav className="extra-nav"><Link href="/" className="btn quiet"><ArrowLeft size={17}/>Back to Atlas</Link></nav>
  <header className="extra-heading"><h1>Settings</h1><p>Manage your public profile and study music.</p></header>
  <SettingsPanel sharing={sharing} profile={profile?{name:profile.name,avatar:profile.avatar,photoUrl:profilePhotoUrl(profile.photo_key)}:null} signIn={chatGPTSignInPath('/settings')}/>
 </main>;
}
