import React, { useState } from 'react';
import { MapPin, UserPlus, Check, MessageCircle, BadgeCheck } from 'lucide-react';

export default function ProfileCard({
  name,
  verified = false,
  role,
  location,
  workType,
  stats,
  bio,
  tags = [],
  avatar,
  online = false,
  onMessageClick,
}) {
  const [isFollowing, setIsFollowing] = useState(false);

  const handleFollowToggle = () => {
    setIsFollowing((prev) => !prev);
  };

  return (
    <div className="profile-card">
      {/* الصورة الشخصية بحجم 80x80px */}
      <div className="avatar-section">
        <div className="avatar-ring">
          <img src={avatar} alt={name} className="avatar-img" />
          {online && <span className="online-dot" title="Online" />}
        </div>
      </div>

      {/* الاسم وشارة التوثيق والدور الوظيفي */}
      <div className="identity-section">
        <div className="name-row">
          <h2 className="profile-name">{name}</h2>
          {verified && (
            <BadgeCheck size={18} className="verified-icon" />
          )}
        </div>

        <p className="profile-role">{role}</p>

        <div className="meta-row">
          <span className="location-item">
            <MapPin size={13} />
            <span>{location}</span>
          </span>
          <span className="work-pill">{workType}</span>
        </div>
      </div>

      {/* الإحصائيات الثلاث */}
      <div className="stats-grid">
        <div className="stat-item">
          <span className="stat-value">{stats.projects}</span>
          <span className="stat-label">Projects</span>
        </div>

        <div className="stat-item stat-bordered">
          <span className="stat-value">
            {isFollowing ? "8.5k" : stats.followers}
          </span>
          <span className="stat-label">Followers</span>
        </div>

        <div className="stat-item">
          <span className="stat-value">{stats.connections}</span>
          <span className="stat-label">Connections</span>
        </div>
      </div>

      {/* النبذة التعريفية */}
      <p className="profile-bio">{bio}</p>

      {/* الوسوم (Tags) */}
      <div className="tags-row">
        {tags.map((tag, index) => (
          <span key={index} className="tag-chip">
            {tag}
          </span>
        ))}
      </div>

      {/* أزرار المتابعة والرسالة */}
      <div className="actions-row">
        <button
          type="button"
          onClick={handleFollowToggle}
          className={`btn-follow ${isFollowing ? 'following' : ''}`}
        >
          {isFollowing ? <Check size={15} /> : <UserPlus size={15} />}
          <span>{isFollowing ? "Following" : "Follow"}</span>
        </button>

        <button
          type="button"
          onClick={onMessageClick}
          className="btn-message"
        >
          <MessageCircle size={15} />
          <span>Message</span>
        </button>
      </div>
    </div>
  );
}