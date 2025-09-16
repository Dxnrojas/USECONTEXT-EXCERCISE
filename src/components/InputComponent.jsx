import { useContext, useState } from 'react';
import { ProfileContext } from '../contexts/ProfileContext';

const InputComponent = () => {
  const {profile, setProfile} = useContext(ProfileContext);
  const [inputValue, setInputValue] = useState('');

   const handleUpdate = () => {
        setProfile(inputValue);
    }

  return (
    <>
      <input
        type="text"
        value={inputValue}
        onChange={(e) => setInputValue(e.target.value)}
      />
      <button onClick={handleUpdate}>Update</button>
      <h1></h1>
    </>
  );
};

export default InputComponent;