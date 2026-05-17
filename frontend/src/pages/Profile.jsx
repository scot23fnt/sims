import { useContext, useState, useRef } from 'react';
import { AuthContext } from '../context/AuthContext';
import { useLang } from '../context/LangContext';
import axios from '../api/axios';

const Profile = () => {
  const { user, logout, updateUser } = useContext(AuthContext);
  const { t } = useLang();
  const [photo, setPhoto] = useState(user?.photo || null);
  const [pwForm, setPwForm] = useState({ currentPassword: '', newPassword: '', confirmPassword: '' });
  const [pwLoading, setPwLoading] = useState(false);
  const [pwError, setPwError] = useState('');
  const [pwSuccess, setPwSuccess] = useState('');
  const fileRef = useRef();

  const joined = user?._id
    ? new Date(parseInt(user._id.substring(0, 8), 16) * 1000).toLocaleDateString()
    : 'N/A';

  const handlePhotoChange = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    if (file.size > 2 * 1024 * 1024) {
      alert('Photo is too large. Max 2MB.');
      return;
    }
    const reader = new FileReader();
    reader.onload = (ev) => {
      const base64 = ev.target.result;
      setPhoto(base64);
      updateUser({ photo: base64 });
    };
    reader.readAsDataURL(file);
  };

  const handleRemovePhoto = () => {
    setPhoto(null);
    updateUser({ photo: null });
  };

  const handlePwChange = (e) => setPwForm({ ...pwForm, [e.target.name]: e.target.value });

  const handlePwSubmit = async (e) => {
    e.preventDefault();
    setPwError('');
    setPwSuccess('');

    if (pwForm.newPassword !== pwForm.confirmPassword) {
      setPwError(t.pwMismatch);
      return;
    }
    if (pwForm.newPassword.length < 6) {
      setPwError(t.pwTooShort);
      return;
    }

    setPwLoading(true);
    try {
      const res = await axios.put('/auth/changepassword', {
        currentPassword: pwForm.currentPassword,
        newPassword: pwForm.newPassword,
      });
      setPwSuccess(res.data.message || t.pwChanged);
      setPwForm({ currentPassword: '', newPassword: '', confirmPassword: '' });
    } catch (err) {
      setPwError(err.response?.data?.message || t.pwWrong);
    } finally {
      setPwLoading(false);
    }
  };

  return (
    <div className="page">
      <div className="page-header">
        <div>
          <h1>{t.profileTitle}</h1>
          <p>{t.profileSub}</p>
        </div>
      </div>

      {/* Profile hero card */}
      <div className="profile-card">
        <div className="profile-photo-wrap">
          {/* Clicking the circle opens file picker */}
          <div
            className="profile-photo-circle clickable-avatar"
            onClick={() => fileRef.current.click()}
            title={t.uploadPhoto}
          >
            {photo ? (
              <img src={photo} alt="Profile" className="profile-photo-img" />
            ) : (
              <span className="profile-photo-initial">
                {user?.name?.charAt(0).toUpperCase()}
              </span>
            )}
            <div className="avatar-overlay">
              <span>{t.uploadPhoto}</span>
            </div>
          </div>
          {photo && (
            <button className="photo-remove-btn" onClick={handleRemovePhoto}>
              {t.removePhoto}
            </button>
          )}
          <input
            ref={fileRef}
            type="file"
            accept="image/*"
            style={{ display: 'none' }}
            onChange={handlePhotoChange}
          />
        </div>

        <div className="profile-info">
          <h2>{user?.name}</h2>
          <p className="profile-email">{user?.email}</p>
          <span className={`role-badge ${user?.role === 'admin' ? 'role-admin' : 'role-user'}`}>
            {user?.role === 'admin' ? t.admin : t.user}
          </span>
        </div>
      </div>

      {/* Detail cards */}
      <div className="profile-details-grid">
        <div className="profile-detail-card">
          <div className="detail-icon">A</div>
          <div>
            <p className="detail-label">{t.fullName}</p>
            <p className="detail-value">{user?.name}</p>
          </div>
        </div>
        <div className="profile-detail-card">
          <div className="detail-icon">@</div>
          <div>
            <p className="detail-label">{t.email}</p>
            <p className="detail-value">{user?.email}</p>
          </div>
        </div>
        <div className="profile-detail-card">
          <div className="detail-icon">R</div>
          <div>
            <p className="detail-label">{t.role}</p>
            <p className="detail-value" style={{ textTransform: 'capitalize' }}>{user?.role}</p>
          </div>
        </div>
        <div className="profile-detail-card">
          <div className="detail-icon">D</div>
          <div>
            <p className="detail-label">{t.joinedOn}</p>
            <p className="detail-value">{joined}</p>
          </div>
        </div>
      </div>

      {/* Change password */}
      <div className="form-card">
        <div className="form-card-header">
          <h2>{t.changePassword}</h2>
        </div>

        {pwError   && <div className="alert alert-error">{pwError}</div>}
        {pwSuccess && <div className="alert alert-success">{pwSuccess}</div>}

        <form onSubmit={handlePwSubmit} className="part-form">
          <div className="form-row">
            <div className="form-group">
              <label htmlFor="currentPassword">{t.currentPw}</label>
              <input id="currentPassword" type="password" name="currentPassword" value={pwForm.currentPassword} onChange={handlePwChange} placeholder="••••••••" required />
            </div>
            <div className="form-group">
              <label htmlFor="newPassword">{t.newPw}</label>
              <input id="newPassword" type="password" name="newPassword" value={pwForm.newPassword} onChange={handlePwChange} placeholder="••••••••" required />
            </div>
            <div className="form-group">
              <label htmlFor="confirmPassword">{t.confirmPw}</label>
              <input id="confirmPassword" type="password" name="confirmPassword" value={pwForm.confirmPassword} onChange={handlePwChange} placeholder="••••••••" required />
            </div>
          </div>
          <button type="submit" className="btn btn-primary btn-submit" disabled={pwLoading}>
            {pwLoading
              ? <span className="btn-loading"><span className="spinner" /> {t.adding}</span>
              : t.confirmChange}
          </button>
        </form>
      </div>

      {/* Logout */}
      <div className="profile-actions">
        <button className="btn btn-danger" onClick={logout}>
          {t.logoutBtn}
        </button>
      </div>
    </div>
  );
};

export default Profile;
