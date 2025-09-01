import { useState, useEffect } from 'react';
import { useAuth } from '../../contexts/AuthContext';
import { useNavigate } from 'react-router-dom';
import { LogOut, User, Settings, Eye, Plus } from 'lucide-react';
import { getFirestore, collection, query, where, onSnapshot, doc, deleteDoc } from 'firebase/firestore';
import PDFGenerator from './PDFGenerator';




export const Dashboard = () => {
  const { currentUser, userProfile, signout, updateUserProfile } = useAuth();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('overview');
  const [form, setForm] = useState({
    name: '',
    title: '',
    bio: '',
    location: '',
    phone: '',
    email: '',
    socialLinks: { github: '', linkedin: '', twitter: '', website: '' },
    skills: [], // { name: '', description: '' }
  });
  const [saving, setSaving] = useState(false);
  const [saveMsg, setSaveMsg] = useState('');
  const [projects, setProjects] = useState([]);
  const [loadingProjects, setLoadingProjects] = useState(true);
  const [error, setError] = useState('');

  const [skillsEditMode, setSkillsEditMode] = useState(false);
  const [skillsDraft, setSkillsDraft] = useState([]);
  const [skillsMsg, setSkillsMsg] = useState('');

  useEffect(() => {
    if (skillsEditMode) {
      setSkillsDraft(Array.isArray(userProfile?.portfolio?.allSkills) ? [...userProfile.portfolio.allSkills] : []);
    }
  }, [skillsEditMode, userProfile?.portfolio?.allSkills]);

  useEffect(() => {
    if (userProfile?.portfolio) {
      const p = userProfile.portfolio;
      setForm({
        name: p.name || currentUser?.displayName || '',
        title: p.title || '',
        bio: p.bio || '',
        location: p.location || '',
        phone: p.phone || '',
        email: p.email || currentUser?.email || '',
        socialLinks: {
          github: p.socialLinks?.github || '',
          linkedin: p.socialLinks?.linkedin || '',
          twitter: p.socialLinks?.twitter || '',
          website: p.socialLinks?.website || '',
        },
        skills: Array.isArray(p.skills) ? p.skills : [],
      });
    }
  }, [userProfile, currentUser]);

  useEffect(() => {
    if (!currentUser) return;
    const db = getFirestore();
    const q = query(collection(db, 'projects'), where('userId', '==', currentUser.uid));
    const unsub = onSnapshot(q, (snap) => {
      setProjects(snap.docs.map(doc => ({ id: doc.id, ...doc.data() })));
      setLoadingProjects(false);
    }, (err) => {
      setError('Failed to load projects.');
      setLoadingProjects(false);
    });
    return () => unsub();
  }, [currentUser]);

  const handleSignout = async () => {
    try {
      await signout();
      navigate('/login');
    } catch (error) {
      console.error('Failed to sign out:', error);
    }
  };

  const handleViewPortfolio = () => {
    navigate('/');
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    if (name.startsWith('social_')) {
      const key = name.replace('social_', '');
      setForm((prev) => ({ ...prev, socialLinks: { ...prev.socialLinks, [key]: value } }));
    } else {
      setForm((prev) => ({ ...prev, [name]: value }));
    }
  };

  const handleSave = async (e) => {
    e.preventDefault();
    
    if (!form.name.trim() 
      || !form.title.trim() || !form.bio.trim() || !form.location.trim() || !form.phone.trim() || !form.email.trim()) {
      setSaveMsg('Please fill in all required fields.');
      return;
    }
    if (!Array.isArray(form.skills) 
    || form.skills.length < 3 || form.skills.some(s => !s.name.trim() || !s.description.trim())) {
      setSaveMsg('Please add 3 skills and fill in their name and description.');
      return;
    }
    try {
      setSaving(true);
      setSaveMsg('');
    
      const allSkills = userProfile?.portfolio?.allSkills || [];
      await updateUserProfile(currentUser.uid, { portfolio: { ...form, allSkills } });
      setSaveMsg('Saved successfully');
    } catch (err) {
      console.error(err);
      setSaveMsg('Failed to save changes');
    } finally {
      setSaving(false);
      setTimeout(() => setSaveMsg(''), 2500);
    }
  };

  const handleAddProject = () => {
    navigate('/dashboard/add-project');
  };

  const handleEditProject = (projectId) => {
    navigate(`/dashboard/edit-project/${projectId}`);
  };

  const handleDeleteProject = async (projectId) => {
    if (!window.confirm('Delete this project?')) return;
    try {
      const db = getFirestore();
      await deleteDoc(doc(db, 'projects', projectId));
    } catch (err) {
      setError('Failed to delete project.');
    }
  };


  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="bg-card border-b border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            <div className="flex items-center space-x-4">
              <h1 className="text-2xl font-bold text-foreground">Portfolio Dashboard</h1>
            </div>
            <div className="flex items-center space-x-4">
              <span className="text-sm text-muted-foreground">
                Welcome, {currentUser?.displayName || 'User'}
              </span>
              <button
                onClick={handleSignout}
                className="flex items-center space-x-2 px-4 py-2 text-sm font-medium text-foreground hover:text-primary transition-colors"
              >
                <LogOut size={16} />
                <span>Sign out</span>
              </button>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Sidebar */}
          <div className="lg:col-span-1">
            <nav className="space-y-2">
              <button
                onClick={() => setActiveTab('overview')}
                className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg text-left transition-colors ${
                  activeTab === 'overview'
                    ? 'bg-primary text-primary-foreground'
                    : 'text-foreground hover:bg-card'
                }`}
              >
                <User size={20} />
                <span>Overview</span>
              </button>
              <button
                onClick={() => setActiveTab('profile')}
                className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg text-left transition-colors ${
                  activeTab === 'profile'
                    ? 'bg-primary text-primary-foreground'
                    : 'text-foreground hover:bg-card'
                }`}
              >
                <Settings size={20} />
                <span>Profile Settings</span>
              </button>
            </nav>
          </div>

          {/* Main Content */}
          <div className="lg:col-span-3">
            {activeTab === 'overview' && (
              <div className="space-y-6">
                <div className="bg-card rounded-lg p-6">
                  <h2 className="text-xl font-semibold text-foreground mb-4">Portfolio Overview</h2>
                  
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
                    <div className="bg-background rounded-lg p-4">
                      <h3 className="text-sm font-medium text-muted-foreground">Name</h3>
                      <p className="text-lg font-semibold text-foreground">
                        {userProfile?.portfolio?.name || 'Not set'}
                      </p>
                    </div>
                    
                    <div className="bg-background rounded-lg p-4">
                      <h3 className="text-sm font-medium text-muted-foreground">Role</h3>
                      <p className="text-lg font-semibold text-foreground">
                        {userProfile?.portfolio?.title || 'Not set'}
                      </p>
                    </div>
                    
                    <div className="bg-background rounded-lg p-4">
                      <h3 className="text-sm font-medium text-muted-foreground">Location</h3>
                      <p className="text-lg font-semibold text-foreground">
                        {userProfile?.portfolio?.location || 'Not set'}
                      </p>
                    </div>
                  </div>

                  <div className="flex flex-row flex-wrap gap-1 md:flex-nowrap md:space-x-4">
                    <button
                      onClick={handleViewPortfolio}
                      className="flex items-center space-x-2 px-4 py-2 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition-colors"
                    >
                      <Eye size={16} />
                      <span>View Portfolio</span>
                    </button>
                    
                    <button
                      onClick={() => setActiveTab('profile')}
                      className="flex items-center space-x-2 px-4 py-2 border border-border text-foreground rounded-lg hover:bg-card transition-colors"
                    >
                      <Settings size={16} />
                      <span>Edit Profile</span>
                    </button>

                    <PDFGenerator />
                  </div>
                </div>

                <div className="bg-card rounded-lg p-6">
                  <div className="flex items-center justify-between mb-4">
                    <h2 className="text-xl font-semibold text-foreground">Your Projects</h2>
                    <button onClick={handleAddProject} className="px-4 py-2 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition-colors">Add Project</button>
                  </div>
                  {loadingProjects ? (
                    <div>Loading...</div>
                  ) : projects.length === 0 ? (
                    <div className="empty-project-card" style={{ border: '1px dashed #ccc', padding: 32, marginTop: 16 }}>
                      <p>Your project will be shown here.</p>
                    </div>
                  ) : (
                    <div className="project-list" style={{ display: 'flex', flexWrap: 'wrap', gap: 16, marginTop: 16 }}>
                      {projects.map(project => (
                        <div key={project.id} className="project-card" style={{ border: '1px solid #eee', borderRadius: 8, padding: 16, width: 300 }}>
                          {project.image && <img src={project.image} alt={project.title} style={{ width: '100%', height: 150, objectFit: 'cover', borderRadius: 4 }} />}
                          <h3>{project.title}</h3>
                          <p className="break-words whitespace-normal">{project.description}</p>
                          <div style={{ margin: '8px 0' }}>
                            {project.tags && project.tags.length > 0 ? project.tags.map(tag => (
                              <span key={tag} style={{ background: '#1d003dff', borderRadius: 4, padding: '2px 8px', marginRight: 4 }}>{tag}</span>
                            )) : <span style={{ color: '#aaa' }}>No tags</span>}
                          </div>
                          <button onClick={() => handleDeleteProject(project.id)} style={{ color: 'white', background: '#e63946', borderRadius: 4, padding: '4px 8px' }}>Delete</button>
                        </div>
                      ))}x
                    </div>
                  )}
                  {error && <div style={{ color: 'red' }}>{error}</div>}
                </div>
              </div>
            )}

            {activeTab === 'profile' && (
              <div className="bg-card rounded-lg p-6">
                <h2 className="text-xl font-semibold text-foreground mb-6">Profile Settings</h2>
                <form onSubmit={handleSave} className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-medium text-foreground">Name</label>
                      <input name="name" value={form.name} onChange={handleChange} className="mt-1 block w-full px-3 py-2 border border-border rounded-md bg-background text-foreground" placeholder="Your name" />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-foreground">Role</label>
                      <input name="title" value={form.title} onChange={handleChange} className="mt-1 block w-full px-3 py-2 border border-border rounded-md bg-background text-foreground" placeholder="e.g., Frontend Developer" />
                    </div>
                    <div className="md:col-span-2">
                      <label className="block text-sm font-medium text-foreground">Bio</label>
                      <textarea name="bio" value={form.bio} onChange={handleChange} rows="4" className="mt-1 block w-full px-3 py-2 border border-border rounded-md bg-background text-foreground" placeholder="Short introduction" />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-foreground">Location</label>
                      <input name="location" value={form.location} onChange={handleChange} className="mt-1 block w-full px-3 py-2 border border-border rounded-md bg-background text-foreground" placeholder="City, Country" />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-foreground">Phone</label>
                      <input name="phone" type="tel" value={form.phone} onChange={handleChange} className="mt-1 block w-full px-3 py-2 border border-border rounded-md bg-background text-foreground" placeholder="e.g. +62 812 3456 7890" required />
                    </div>
                    <div className="md:col-span-2">
                      <label className="block text-sm font-medium text-foreground">Email</label>
                      <input name="email" value={form.email} onChange={handleChange} className="mt-1 block w-full px-3 py-2 border border-border rounded-md bg-background text-foreground" placeholder="Contact email" />
                    </div>
                  </div>

                  <div className="space-y-4">
                    <h3 className="text-lg font-semibold text-foreground">Social Links</h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div>
                        <label className="block text-sm font-medium text-foreground">GitHub</label>
                        <input name="social_github" value={form.socialLinks.github} onChange={handleChange} className="mt-1 block w-full px-3 py-2 border border-border rounded-md bg-background text-foreground" placeholder="https://github.com/username" />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-foreground">LinkedIn</label>
                        <input name="social_linkedin" value={form.socialLinks.linkedin} onChange={handleChange} className="mt-1 block w-full px-3 py-2 border border-border rounded-md bg-background text-foreground" placeholder="https://linkedin.com/in/username" />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-foreground">Instagram</label>
                        <input name="social_twitter" value={form.socialLinks.twitter} onChange={handleChange} className="mt-1 block w-full px-3 py-2 border border-border rounded-md bg-background text-foreground" placeholder="https://instagram.com/username" />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-foreground">Website</label>
                        <input name="social_website" value={form.socialLinks.website} onChange={handleChange} className="mt-1 block w-full px-3 py-2 border border-border rounded-md bg-background text-foreground" placeholder="https://your-site.com" />
                      </div>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <h3 className="text-lg font-semibold text-foreground">Hard Skill</h3>
                    <div className="space-y-3">
                      {[0, 1, 2].map(idx => (
                        <div key={idx} className="flex flex-col md:flex-row md:items-center md:space-x-3 bg-muted/10 rounded-lg p-3">
                          <div className="flex flex-col flex-1">
                            <input
                              type="text"
                              className="mb-2 px-2 py-1 rounded border border-border bg-background text-foreground w-full md:w-1/2"
                              placeholder="Skill you want to highlight"
                              value={form.skills[idx]?.name || ''}
                              onChange={e => {
                                const newSkills = [...form.skills];
                                newSkills[idx] = newSkills[idx] || { name: '', description: '' };
                                newSkills[idx].name = e.target.value;
                                setForm(f => ({ ...f, skills: newSkills }));
                              }}
                            />
                            <textarea
                              className="px-2 py-1 rounded border border-border bg-background text-foreground w-full mt-1"
                              placeholder="Skill description"
                              value={form.skills[idx]?.description || ''}
                              onChange={e => {
                                const newSkills = [...form.skills];
                                newSkills[idx] = newSkills[idx] || { name: '', description: '' };
                                newSkills[idx].description = e.target.value;
                                setForm(f => ({ ...f, skills: newSkills }));
                              }}
                              rows={2}
                            />
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                  {/* Skills Section (Editable) */}
                  <div className="space-y-2 mt-8">
                    <div className="flex items-center justify-between">
                      <h3 className="text-lg font-semibold text-foreground">Skills</h3>
                      {!skillsEditMode ? (
                        <button type="button" className="px-3 py-1 bg-primary text-primary-foreground rounded hover:bg-primary/90 transition-colors text-sm" onClick={() => setSkillsEditMode(true)}>Edit/Add</button>
                      ) : (
                        <div className="flex gap-2">
                          <button type="button" className="px-3 py-1 bg-primary text-primary-foreground rounded hover:bg-primary/90 transition-colors text-sm" onClick={async () => {
                       
                            if (skillsDraft.length === 0) {
                              setSkillsMsg('Add at least 1 skill.');
                              return;
                            }
                            if (skillsDraft.length > 15) {
                              setSkillsMsg('Maximum 15 skills allowed.');
                              return;
                            }
                            if (skillsDraft.some(s => !s.name?.trim() || typeof s.level !== 'number' || s.level < 0 || s.level > 100 || !s.category)) {
                              setSkillsMsg('Fill all fields. Level must be 0-100.');
                              return;
                            }
                            setSkillsMsg('');
                            setSaving(true);
                            try {
                              await updateUserProfile(currentUser.uid, { portfolio: { ...form, allSkills: skillsDraft } });
                 
                              if (userProfile && userProfile.portfolio) {
                                userProfile.portfolio.allSkills = [...skillsDraft];
                              }
                              setSkillsEditMode(false);
                            } catch (e) {
                              setSkillsMsg('Failed to save.');
                            } finally {
                              setSaving(false);
                            }
                          }}>Save</button>
                          <button type="button" className="px-3 py-1 bg-muted text-foreground rounded border border-border hover:bg-muted/80 transition-colors text-sm" onClick={() => { setSkillsEditMode(false); setSkillsMsg(''); }}>Cancel</button>
                        </div>
                      )}
                    </div>
                    {!skillsEditMode ? (
                      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                        {(userProfile?.portfolio?.allSkills || []).slice(0, 15).map((skill, idx) => (
                          <div key={idx} className="bg-muted/10 rounded-lg p-3 flex flex-col gap-2">
                            <div className="flex items-center justify-between">
                              <span className="font-medium text-foreground">{skill.name}</span>
                              <span className="text-xs px-2 py-0.5 rounded bg-primary/10 text-primary font-semibold">{skill.category || 'Skill'}</span>
                            </div>
                            <div className="flex items-center gap-2">
                              <div className="w-full bg-border rounded h-2 overflow-hidden">
                                <div className="bg-primary h-2 rounded" style={{ width: `${skill.level || 0}%` }}></div>
                              </div>
                              <span className="text-xs text-muted-foreground w-10 text-right">{skill.level || 0}%</span>
                            </div>
                          </div>
                        ))}
                        {(userProfile?.portfolio?.allSkills?.length || 0) === 0 && (
                          <div className="col-span-full text-muted-foreground text-center py-4">No skills added yet.</div>
                        )}
                      </div>
                    ) : (
                      <div className="space-y-3">
                        {skillsDraft.map((skill, idx) => (
                          <div key={idx} className="flex flex-col md:flex-row md:items-center md:space-x-3 bg-muted/10 rounded-lg p-3 relative">
                            <div className="flex-1 flex flex-col gap-1">
                              <input
                                type="text"
                                className="px-2 py-1 rounded border border-border bg-background text-foreground max-w-xs"
                                placeholder="Skill name"
                                value={skill.name}
                                onChange={e => {
                                  const arr = [...skillsDraft];
                                  arr[idx].name = e.target.value;
                                  setSkillsDraft(arr);
                                }}
                              />
                              <div className="flex items-center gap-2 mt-1">
                                <input
                                  type="range"
                                  min={0}
                                  max={100}
                                  value={skill.level || 0}
                                  onChange={e => {
                                    const arr = [...skillsDraft];
                                    arr[idx].level = Number(e.target.value);
                                    setSkillsDraft(arr);
                                  }}
                                  className="w-full accent-primary"
                                  style={{ accentColor: 'var(--color-primary, #a78bfa)' }}
                                />
                                <span className="text-xs w-10 text-right">{skill.level || 0}%</span>
                              </div>
                              <div className="flex items-center gap-2 mt-1">
                                <span className="text-xs text-muted-foreground">Category:</span>
                                <button type="button" className={`px-2 py-1 rounded text-xs font-semibold border transition-colors ${skill.category === 'Skill' ? 'bg-primary text-primary-foreground border-primary' : 'bg-muted border-border text-foreground'}`} onClick={() => {
                                  const arr = [...skillsDraft];
                                  arr[idx].category = 'Skill';
                                  setSkillsDraft(arr);
                                }}>Skill</button>
                                <button type="button" className={`px-2 py-1 rounded text-xs font-semibold border transition-colors ${skill.category === 'Tool' ? 'bg-primary text-primary-foreground border-primary' : 'bg-muted border-border text-foreground'}`} onClick={() => {
                                  const arr = [...skillsDraft];
                                  arr[idx].category = 'Tool';
                                  setSkillsDraft(arr);
                                }}>Tool</button>
                              </div>
                            </div>
                            <button type="button" className="absolute top-2 right-2 border border-red-500 bg-red-500 text-white hover:bg-red-600 hover:border-red-600 text-xs px-3 py-1 rounded transition-colors" onClick={() => {
                              const arr = [...skillsDraft];
                              arr.splice(idx, 1);
                              setSkillsDraft(arr);
                            }}>Delete</button>
                          </div>
                        ))}
                        {skillsDraft.length < 15 && (
                          <button type="button" className="flex items-center gap-2 px-3 py-2 bg-primary text-primary-foreground rounded hover:bg-primary/90 transition-colors text-sm" onClick={() => setSkillsDraft([...skillsDraft, { name: '', level: 0, category: 'Skill' }])}>
                            <Plus size={16} /> Add Skill
                          </button>
                        )}
                        {skillsMsg && <div className="text-sm text-red-500 mt-2">{skillsMsg}</div>}
                      </div>
                    )}
                  </div>
                  <div className="flex items-center space-x-3 mt-6">
                    <button type="submit" disabled={saving} className="px-4 py-2 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 disabled:opacity-50">
                      {saving ? 'Saving...' : 'Save Changes'}
                    </button>
                    {saveMsg && <span className="text-sm text-muted-foreground">{saveMsg}</span>}
                  </div>
                </form>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
