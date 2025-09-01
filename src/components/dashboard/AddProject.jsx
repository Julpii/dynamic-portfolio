import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { getFirestore, collection, addDoc } from 'firebase/firestore';
import { useAuth } from '../../contexts/AuthContext';
import { uploadFileToFirebase } from '../../lib/firebaseStorage';

const AddProject = () => {
  const { currentUser } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({
    title: '',
    description: '',
    image: null,
    tags: [],
    tagInput: '',
  });
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState('');
  const [successMsg, setSuccessMsg] = useState('');
  const [preview, setPreview] = useState(null);

  const handleChange = (e) => {
    const { name, value, files } = e.target;
    if (name === 'image') {
      setForm({ ...form, image: files[0] });
      setPreview(URL.createObjectURL(files[0]));
    } else {
      setForm({ ...form, [name]: value });
    }
  };

  const handleTagAdd = (e) => {
    e.preventDefault();
    const tag = form.tagInput.trim();
    if (tag && form.tags.length < 3 && !form.tags.includes(tag)) {
      setForm({ ...form, tags: [...form.tags, tag], tagInput: '' });
    }
  };

  const handleTagRemove = (tag) => {
    setForm({ ...form, tags: form.tags.filter((t) => t !== tag) });
  };

  const validate = () => {
    if (!form.title.trim()) return 'Title is required.';
    if (!form.description.trim()) return 'Description is required.';
    if (!form.image) return 'Image is required.';
    if (form.tags.length > 3) return 'Maximum 3 tags allowed.';
    return '';
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccessMsg('');
    const validationError = validate();
    if (validationError) {
      setError(validationError);
      return;
    }
    setUploading(true);
    try {
     
      console.log('Uploading file to Firebase Storage:', form.image);
      const firebaseResult = await uploadFileToFirebase(form.image, `users/${currentUser.uid}/projects`);
      const imageUrl = firebaseResult.downloadURL;


      const db = getFirestore();
      await addDoc(collection(db, 'projects'), {
        userId: currentUser.uid,
        title: form.title,
        description: form.description,
        image: imageUrl,
        tags: form.tags,
        createdAt: new Date(),
      });
      setSuccessMsg('Project added successfully!');
      setTimeout(() => navigate('/dashboard'), 1200);
    } catch (err) {
      console.error('Error adding project:', err);
      
     
      const errorMessage = err.message || err.toString();
      
      if (errorMessage.includes('storage/unauthorized') || errorMessage.includes('permission-denied')) {
        setError('Storage access denied. Please check your Firebase Storage rules.');
      } else if (errorMessage.includes('storage/object-not-found')) {
        setError('Storage object not found. Please check your file path.');
      } else if (errorMessage.includes('storage/quota-exceeded')) {
        setError('Storage quota exceeded. Please check your Firebase Storage usage.');
      } else if (errorMessage.includes('storage/canceled')) {
        setError('Upload canceled.');
      } else if (errorMessage.includes('storage/unknown')) {
        setError('Unknown storage error occurred.');
      } else if (errorMessage.includes('Firestore')) {
        setError('Failed to save to database. Please check your Firebase configuration.');
      } else {
        setError(`Failed to add project: ${errorMessage}`);
      }
    }
    setUploading(false);
  };

  return (
    <div>
      <button
        type="button"
        onClick={() => navigate('/dashboard')}
        className="absolute top-4 left-4 px-4 py-2 bg-background border border-border rounded hover:bg-muted-foreground/10"
        style={{ zIndex: 10 }}
      >
        &larr; Back to Dashboard
      </button>
      
      <div className="max-w-xl mx-auto mt-12 bg-card rounded-lg shadow p-8 relative">
        <h2 className="text-2xl font-bold mb-6 text-center">Add New Project</h2>
        
        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label className="block mb-1 font-medium">Title<span className="text-red-500">*</span></label>
            <input name="title" value={form.title} onChange={handleChange} required className="w-full p-2 border border-border rounded bg-background text-foreground" />
          </div>
          <div>
            <label className="block mb-1 font-medium">Description<span className="text-red-500">*</span></label>
            <textarea name="description" value={form.description} onChange={handleChange} required className="w-full p-2 border border-border rounded bg-background text-foreground" />
          </div>
          <div>
            <label className="block mb-1 font-medium">Image<span className="text-red-500">*</span></label>
            <input type="file" name="image" accept="image/*" onChange={handleChange} required className="w-full border border-border rounded bg-background text-foreground cursor-pointer py-2 px-3" style={{ borderStyle: 'dashed' }} />
            {preview && <img src={preview} alt="Preview" className="mt-2 rounded shadow max-h-40" />}
          </div>
          <div>
            <label className="block mb-1 font-medium">Tags <span className="text-xs text-muted-foreground">(max 3, optional)</span></label>
            <div className="flex flex-wrap gap-2 mb-2">
              {form.tags.map((tag) => (
                <span key={tag} className="inline-flex items-center bg-secondary text-secondary-foreground rounded px-2 py-1">
                  {tag}
                  <button type="button" onClick={() => handleTagRemove(tag)} className="ml-1 text-red-500">×</button>
                </span>
              ))}
            </div>
            <div className="flex gap-2">
              <input
                name="tagInput"
                value={form.tagInput}
                onChange={(e) => setForm({ ...form, tagInput: e.target.value })}
                maxLength={20}
                className="flex-1 p-2 border border-border rounded bg-background text-foreground"
                placeholder="Add a tag"
              />
              <button onClick={handleTagAdd} disabled={form.tags.length >= 3} className="px-3 py-1 bg-primary text-primary-foreground rounded disabled:opacity-50">Add Tag</button>
            </div>
          </div>
          {error && <div className="text-red-500 text-sm text-center">{error}</div>}
          {successMsg && <div className="text-green-600 text-sm text-center font-semibold">{successMsg}</div>}
          <button type="submit" disabled={uploading} className="w-full py-2 bg-primary text-primary-foreground rounded font-semibold disabled:opacity-50">
            {uploading ? 'Saving...' : 'Save Project'}
          </button>
        </form>
      </div>
    </div>
  );
};

export default AddProject;
