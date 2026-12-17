'use client';

import {useState, type FormEvent} from 'react';
import {Check, Headphones, LogIn, LogOut, Monitor, ShieldCheck, UserRound} from 'lucide-react';
import {InterfaceControls} from '../interface-preferences';
import type {ProfileSharing} from '../../lib/live-presence';
import ProfileEditor from '../profile-editor';

type Profile = {name: string; avatar: number; photoUrl?: string | null};
type Account = {email: string; signOut: string};
type Notice = {message: string; error?: boolean};

const sharingOptions = [
  {key: 'ranked', label: 'Ranked accomplishments', detail: 'Show your best ranked scores and challenge totals on your profile. The leaderboards still list ranked results.'},
  {key: 'activity', label: 'Study totals', detail: 'Show your completed sessions and accuracy by unit.'},
  {key: 'history', label: 'Recent quiz scores', detail: 'Show scores from your ten most recent completed unit quizzes.'},
  {key: 'lastSeen', label: 'Last visit', detail: 'Show an approximate time after you go offline. Open tabs can still appear online.'},
  {key: 'email', label: 'ChatGPT account email', detail: 'Let signed-in Atlas members see your email when they open your profile.'},
] as const satisfies readonly {key: keyof ProfileSharing; label: string; detail: string}[];

const hiddenDetails: ProfileSharing = {ranked: false, activity: false, history: false, lastSeen: false, email: false};
const sections = [
  {id: 'account', label: 'Account', Icon: LogIn},
  {id: 'profile', label: 'Profile', Icon: UserRound},
  {id: 'privacy', label: 'Privacy', Icon: ShieldCheck},
  {id: 'appearance', label: 'Appearance', Icon: Monitor},
  {id: 'study-music', label: 'Study music', Icon: Headphones},
] as const;

export default function SettingsPanel({account, sharing, profile: initialProfile, signIn}: {
  account: Account | null;
  sharing: ProfileSharing | null;
  profile: Profile | null;
  signIn: string;
}) {
  const [profile, setProfile] = useState(initialProfile);
  const [prefs, setPrefs] = useState(sharing);
  const [saved, setSaved] = useState(sharing);
  const [busy, setBusy] = useState(false);
  const [notice, setNotice] = useState<Notice | null>(null);
  const [profileSaved, setProfileSaved] = useState(false);
  const changed = sharingOptions.some(({key}) => prefs?.[key] !== saved?.[key]);
  const sharedCount = sharingOptions.filter(({key}) => prefs?.[key]).length;

  function editSharing(next: ProfileSharing | null) {
    setPrefs(next);
    setNotice(null);
  }

  async function saveSharing(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!prefs || busy || !changed) return;
    setBusy(true);
    setNotice(null);
    try {
      const response = await fetch('/api/profile-sharing', {
        method: 'POST',
        headers: {'Content-Type': 'application/json'},
        body: JSON.stringify(prefs),
      });
      const data = await response.json() as Partial<ProfileSharing> & {error?: string};
      if (!response.ok) throw Error(data.error || 'Could not save sharing settings.');
      if (!sharingOptions.every(({key}) => typeof data[key] === 'boolean')) {
        throw Error('Could not verify the saved settings. Reopen Settings and try again.');
      }
      setPrefs(data as ProfileSharing);
      setSaved(data as ProfileSharing);
      setNotice({message: 'Sharing settings saved.'});
    } catch (error) {
      setNotice({message: error instanceof Error ? error.message : 'Could not save sharing settings.', error: true});
    } finally {
      setBusy(false);
    }
  }

  return <div className="atlas-settings-layout">
    <nav className="atlas-settings-nav" aria-label="Settings sections">
      {sections.filter(({id}) => account || id === 'account' || id === 'appearance' || id === 'study-music').map(({id, label, Icon}) =>
        <a href={'#' + id} key={id}><Icon size={18} aria-hidden="true"/>{label}</a>)}
    </nav>
    <div className="atlas-settings-content">
      <section id="account" className="atlas-settings-card" aria-labelledby="settings-account-title">
        <header className="atlas-settings-card-heading">
          <h2 id="settings-account-title">Account</h2>
          <p>Manage your Atlas sign-in.</p>
        </header>
        <div className="atlas-settings-account">
          <div>
            <strong>{account ? 'Signed in with ChatGPT' : 'Guest access'}</strong>
            <p>{account ? account.email : 'Sign in to personalize your profile and choose what you share.'}</p>
          </div>
          {account
            ? <a className="btn secondary" href={account.signOut} target="_top"><LogOut size={16} aria-hidden="true"/>Sign out</a>
            : <a className="btn primary" href={signIn} target="_top"><LogIn size={16} aria-hidden="true"/>Sign in with ChatGPT</a>}
        </div>
      </section>

      {account && <section id="profile" className="atlas-settings-card" aria-labelledby="settings-profile-title">
        <header className="atlas-settings-card-heading">
          <h2 id="settings-profile-title">Profile appearance</h2>
          <p>Choose the name and photo shown in Atlas.</p>
        </header>
        <ProfileEditor profile={profile ?? undefined} autoFocus={false}
          onSaved={next => {setProfile(next); setProfileSaved(true);}}
          onSaving={saving => {if (saving) setProfileSaved(false);}}/>
        <div className="atlas-settings-status" role="status">{profileSaved && <><Check size={16} aria-hidden="true"/>Profile saved.</>}</div>
      </section>}

      {prefs && <section id="privacy" className="atlas-settings-card" aria-labelledby="settings-privacy-title">
        <header className="atlas-settings-card-heading atlas-settings-sharing-heading">
          <div>
            <h2 id="settings-privacy-title">Profile privacy</h2>
            <p>Your display name and online status appear in the directory. Choose what else people can see.</p>
          </div>
          <span className="atlas-settings-count">{sharedCount} of {sharingOptions.length} optional details {changed ? 'selected' : 'shared'}</span>
        </header>
        <form onSubmit={saveSharing}>
          <fieldset disabled={busy} className="atlas-settings-switches">
            <legend className="sr-only">Optional profile details</legend>
            {sharingOptions.map(({key, label, detail}) => <label className="atlas-settings-switch-row" key={key}>
              <span>
                <strong id={'privacy-label-' + key}>{label}</strong>
                <small id={'privacy-detail-' + key}>{detail}</small>
              </span>
              <input type="checkbox" role="switch" checked={prefs[key]} aria-labelledby={'privacy-label-' + key}
                aria-describedby={'privacy-detail-' + key} onChange={event => editSharing({...prefs, [key]: event.target.checked})}/>
              <span className="atlas-settings-switch" aria-hidden="true"/>
            </label>)}
          </fieldset>
          <div className="atlas-settings-sharing-footer">
            <div className="atlas-settings-status" role="status">
              {notice ? <span className={notice.error ? 'atlas-settings-error' : undefined}>{notice.message}</span>
                : changed ? 'Unsaved changes' : 'These settings are up to date.'}
            </div>
            <div className="atlas-settings-actions">
              <button type="button" className="btn quiet" disabled={busy || !sharedCount} onClick={() => editSharing(hiddenDetails)}>Hide optional details</button>
              <button type="button" className="btn secondary" disabled={busy || !changed} onClick={() => editSharing(saved)}>Undo changes</button>
              <button type="submit" className="btn primary" disabled={busy || !changed}>{busy ? 'Saving…' : 'Save sharing settings'}</button>
            </div>
          </div>
        </form>
      </section>}

      <section id="appearance" className="atlas-settings-card" aria-labelledby="settings-appearance-title">
        <header className="atlas-settings-card-heading">
          <h2 id="settings-appearance-title">Appearance and feedback</h2>
          <p>Preferences for this browser.</p>
        </header>
        <InterfaceControls/>
      </section>

      <section id="study-music" className="atlas-settings-card" aria-labelledby="settings-music-title">
        <header className="atlas-settings-card-heading">
          <h2 id="settings-music-title">Study music</h2>
          <p>Play audio files from this device. Your playlist stays in this browser.</p>
        </header>
        <button type="button" className="btn secondary atlas-settings-music"
          onClick={() => window.dispatchEvent(new Event('atlas:open-music'))}>
          <Headphones size={17} aria-hidden="true"/>Open music player
        </button>
      </section>
    </div>
  </div>;
}
