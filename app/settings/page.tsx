import {ArrowLeft} from 'lucide-react';
import {getChatGPTUser,chatGPTSignInPath,chatGPTSignOutPath} from '../chatgpt-auth';
import {getProfileSharing} from '../../lib/live-presence';
import {one} from '../../lib/quiz-service';
import {profilePhotoUrl} from '../../lib/profile-images';
import SettingsPanel from './settings-panel';
import './settings.css';

export const dynamic='force-dynamic';
export const metadata={title:'Settings · Atlas',robots:{index:false,follow:false}};

export default async function SettingsPage(){
 const user=await getChatGPTUser();
 const [sharing,profile]=user?await Promise.all([getProfileSharing(user.userId),one('SELECT name,avatar,photo_key FROM profiles WHERE user_id=?',user.userId)]):[null,null];
 return <main className="atlas-settings">
  <a href="/" className="btn quiet atlas-settings-back"><ArrowLeft size={17} aria-hidden="true"/>Back to Atlas</a>
  <header className="atlas-settings-title">
   <h1>Settings</h1>
   <p>Manage your account, profile, and study preferences.</p>
  </header>
  <SettingsPanel sharing={sharing} profile={profile?{name:profile.name,avatar:profile.avatar,photoUrl:profilePhotoUrl(profile.photo_key)}:null}
   account={user?{email:user.email,signOut:chatGPTSignOutPath()}:null} signIn={chatGPTSignInPath('/settings')}/>
 </main>;
}
