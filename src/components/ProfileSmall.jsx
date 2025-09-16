import { useContext } from 'react';
import { ProfileContext } from '../contexts/ProfileContext';


const ProfileSmall = () => {
    const {profile} = useContext(ProfileContext);


  return (
    <>
      <p>Profile of {profile}</p>
    </>
  );
};

export default ProfileSmall;