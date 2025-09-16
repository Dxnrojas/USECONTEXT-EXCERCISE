import { useContext } from 'react';
import { ProfileContext } from '../contexts/ProfileContext';
import ProfileSmall from './ProfileSmall';


const ProfileMediim = () => {
    const {profile} = useContext(ProfileContext);


  return (
    <>
      <p>Profile of {profile}</p>
        <ProfileSmall />
    </>
  );
};

export default ProfileMediim;