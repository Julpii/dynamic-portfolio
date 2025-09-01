import { ref, uploadBytes, getDownloadURL, deleteObject } from 'firebase/storage';
import { storage } from './firebase'; 

export const uploadFileToFirebase = async (file, folder = 'images') => {
  const fileName = `${Date.now()}_${file.name}`;
  const storageRef = ref(storage, `${folder}/${fileName}`);
  
  try {
    await uploadBytes(storageRef, file);
    const downloadURL = await getDownloadURL(storageRef);
    return {
      fileName,
      downloadURL,
    };
  } catch (error) {
    console.error('Firebase Storage Upload Error:', error);
    throw error;
  }
};

export const getFirebaseFileUrl = async (filePath) => {
  const storageRef = ref(storage, filePath);
  return await getDownloadURL(storageRef);
};

export const deleteFileFromFirebase = async (filePath) => {
  const storageRef = ref(storage, filePath);
  return await deleteObject(storageRef);
};
