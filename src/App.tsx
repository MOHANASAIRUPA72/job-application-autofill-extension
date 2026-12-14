import React, { useState } from 'react';

interface UserProfile {
  fullName: string;
  email: string;
  phone: string;
  linkedin: string;
  portfolio: string;
  skills: string;
}

export default function App() {
  const [profile, setProfile] = useState<UserProfile>({
    fullName: '',
    email: '',
    phone: '',
    linkedin: '',
    portfolio: '',
    skills: '',
  });

  const [copiedField, setCopiedField] = useState<string | null>(null);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setProfile((prev) => ({ ...prev, [name]: value }));
  };

  const handleCopy = (field: keyof UserProfile) => {
    navigator.clipboard.writeText(profile[field]);
    setCopiedField(field);
    setTimeout(() => setCopiedField(null), 1500);
  };

  return (
    <div style={{ maxWidth: '500px', margin: '40px auto', fontFamily: 'sans-serif', padding: '20px' }}>
      <h2>Job Autofill Profile</h2>
      <p style={{ color: '#555' }}>Save your details for fast job application filling.</p>

      {(Object.keys(profile) as Array<keyof UserProfile>).map((key) => (
        <div key={key} style={{ marginBottom: '15px' }}>
          <label style={{ display: 'block', fontWeight: 'bold', textTransform: 'capitalize', marginBottom: '5px' }}>
            {key}
          </label>
          <div style={{ display: 'flex', gap: '8px' }}>
            <input
              type="text"
              name={key}
              value={profile[key]}
              onChange={handleChange}
              placeholder={`Enter ${key}...`}
              style={{ flex: 1, padding: '8px', borderRadius: '4px', border: '1px solid #ccc' }}
            />
            <button
              type="button"
              onClick={() => handleCopy(key)}
              style={{ padding: '8px 12px', cursor: 'pointer' }}
            >
              {copiedField === key ? 'Copied!' : 'Copy'}
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}
