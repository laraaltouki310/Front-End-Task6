import React from 'react';
import { profilesData } from './components/profilesData.jsx';
import ProfileCard from './components/ProfileCard.jsx';

export default function App() {
  const user = profilesData[0];

  const handleMessage = () => {
    alert(`Opening chat with ${user.name}...`);
  };

  return (
    <div className="canvas-bg">
      <ProfileCard
        name={user.name}
        verified={user.verified}
        role={user.role}
        location={user.location}
        workType={user.workType}
        stats={user.stats}
        bio={user.bio}
        tags={user.tags}
        avatar={user.avatar}
        online={user.online}
        onMessageClick={handleMessage}
      />
    </div>
  );
}