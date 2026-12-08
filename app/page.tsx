import Hub from "./hub";
import {chatGPTSignInPath,chatGPTSignOutPath} from "./chatgpt-auth";
export const dynamic="force-dynamic";
export default function Page(){return <Hub signIn={chatGPTSignInPath("/")} signOut={chatGPTSignOutPath("/")} />;}
