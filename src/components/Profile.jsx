import { useContext } from 'react';
import { ProfileContext } from '../contexts/ProfileContext';
import ProfileMedium from './ProfileMedium';


const Profile = () => {
    const {profile} = useContext(ProfileContext);


  return (
    <>
      <p>Profile of {profile}</p>
        <ProfileMedium />
    </>
  );
};

export default Profile;