import { useEffect, useRef, useState } from 'react';
import { toast } from 'react-hot-toast';
import Layout from '../components/Layout';
import { API_ORIGIN, getStoredUser, usersApi } from '../services/api';

function Profile() {
  const currentUser = getStoredUser() || {};
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [preview, setPreview] = useState('');
  const [selectedImage, setSelectedImage] = useState(null);
  const [uploading, setUploading] = useState(false);
  const [message, setMessage] = useState('');
  const fileInputRef = useRef(null);

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const { data } = await usersApi.getProfile();
        setProfile(data);
      } catch (requestError) {
        setError(requestError.response?.data?.message || 'Failed to load profile');
      } finally {
        setLoading(false);
      }
    };

    fetchProfile();
  }, []);

  useEffect(() => {
    return () => {
      if (preview) {
        URL.revokeObjectURL(preview);
      }
    };
  }, [preview]);

  const handleImageChange = (event) => {
    const file = event.target.files?.[0];
    if (!file) return;

    if (preview) {
      URL.revokeObjectURL(preview);
    }

    setSelectedImage(file);
    setPreview(URL.createObjectURL(file));
    setMessage('');
    setError('');
  };

  const handleUpload = async () => {
    if (!selectedImage) {
      setError('Please select an image first');
      return;
    }

    try {
      setUploading(true);
      setError('');
      setMessage('');

      const formData = new FormData();
      formData.append('profilePhoto', selectedImage);

      const { data } = await usersApi.updateProfilePhoto(formData);
      setProfile(data.user);
      localStorage.setItem('user', JSON.stringify(data.user));
      setSelectedImage(null);
      if (fileInputRef.current) {
        fileInputRef.current.value = '';
      }
      if (preview) {
        URL.revokeObjectURL(preview);
      }
      setPreview('');
      setMessage(data.message || 'Profile photo updated successfully');
      toast.success('Profile updated successfully');
    } catch (requestError) {
      const message = requestError.response?.data?.message || 'Failed to update profile photo';
      setError(message);
      toast.error(message);
    } finally {
      setUploading(false);
    }
  };

  const profileImage = preview
    ? preview
    : profile?.profilePhoto
      ? `${API_ORIGIN}${profile.profilePhoto}`
      : 'https://placehold.co/300x300/e5e7eb/6b7280?text=Avatar';

  return (
    <Layout role={currentUser.role} title="Profile" user={currentUser}>
      <section className="rounded-lg border border-gray-200 bg-white p-6 shadow-sm">
        {loading ? <p className="text-gray-500">Loading profile...</p> : null}
        {error ? <p className="text-sm font-medium text-rose-600">{error}</p> : null}
        {message ? <p className="text-sm font-medium text-emerald-600">{message}</p> : null}

        {profile ? (
          <div className="grid gap-6 lg:grid-cols-[260px_1fr]">
            <div className="rounded-lg border border-gray-200 bg-gray-50 p-4">
              <div className="flex flex-col items-center text-center">
                <img
                  src={profileImage}
                  alt={profile.name}
                  className="h-24 w-24 rounded-full border border-gray-200 object-cover"
                />
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/*"
                  onChange={handleImageChange}
                  className="hidden"
                />
                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  className="mt-3 w-full rounded-md bg-blue-600 px-4 py-2 text-white hover:bg-blue-700"
                >
                  Upload Photo
                </button>
                <button
                  type="button"
                  onClick={handleUpload}
                  disabled={!selectedImage || uploading}
                  className="mt-2 w-full rounded-md border border-gray-300 bg-white px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50 disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {uploading ? 'Uploading...' : 'Save Photo'}
                </button>
              </div>

              <div className="mt-6 border-t border-gray-200 pt-4">
                <p className="text-sm text-gray-500">Profile Photo</p>
                <p className="mt-1 text-sm text-gray-700">
                  Upload a new image to update your account photo.
                </p>
              </div>
            </div>

            <div className="grid gap-4 md:grid-cols-2">
              <ProfileItem label="Name" value={profile.name} />
              <ProfileItem label="Email" value={profile.email?.toLowerCase()} preserveCase />
              <ProfileItem label="Contact" value={profile.contactNumber} preserveCase />
              <ProfileItem label="DOB" value={new Date(profile.dob).toLocaleDateString()} preserveCase />
              <ProfileItem label="Role" value={profile.role} />
              <ProfileItem label="Status" value={profile.status} />
              <div className="rounded-lg border border-gray-200 bg-white p-4 shadow-sm md:col-span-2">
                <p className="text-sm text-gray-500">Address</p>
                <p className="mt-2 font-medium text-gray-800">{profile.address}</p>
              </div>
            </div>
          </div>
        ) : null}
      </section>
    </Layout>
  );
}

function ProfileItem({ label, value, preserveCase = false }) {
  return (
    <div className="rounded-lg border border-gray-200 bg-white p-4 shadow-sm">
      <p className="text-sm text-gray-500">{label}</p>
      <p className={`mt-2 font-medium text-gray-800 ${preserveCase ? '' : 'capitalize'}`}>{value}</p>
    </div>
  );
}

export default Profile;
