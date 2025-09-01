import { useState, useEffect, useRef } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { getFirestore, collection, query, where, onSnapshot } from 'firebase/firestore';

const defaultProjects = [
  {
    id: 1,
    title: "Portfolio Website",
    description: "A modern responsive portfolio website built with React and Tailwind CSS.",
    image: "/projects/project1.png",
    demoUrl: "https://example.com",
    githubUrl: "https://github.com/example/portfolio",
    tags: ["React", "Tailwind", "Responsive"],
  },
  {
    id: 2,
    title: "E-commerce App",
    description: "A scalable e-commerce application with user authentication and payment gateway.",
    image: "/projects/project2.png",
    demoUrl: "https://example.com",
    githubUrl: "https://github.com/example/ecommerce",
    tags: ["React", "Firebase", "Stripe"],
  },
  {
    id: 3,
    title: "Blog Platform",
    description: "A blogging platform with Markdown support and real-time comments.",
    image: "/projects/project3.png",
    demoUrl: "https://example.com",
    githubUrl: "https://github.com/example/blog",
    tags: ["Next.js", "Prisma", "Tailwind"],
  },
];

export const ProjectsSection = ({ userProfile }) => {
  const { currentUser } = useAuth();
  const [userProjects, setUserProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const sectionRef = useRef(null); 

  useEffect(() => {
    if (currentUser) {
      const db = getFirestore();
      const q = query(
        collection(db, 'projects'),
        where('userId', '==', currentUser.uid)
      );
      
      const unsubscribe = onSnapshot(q, (snapshot) => {
        const projects = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
        setUserProjects(projects);
        setLoading(false);
      }, (error) => {
        console.error('Error fetching projects:', error);
        setLoading(false);
      });

      return () => unsubscribe();
    } else {
      setLoading(false);
    }
  }, [currentUser]);

  const getProjectsToShow = () => {
    if (currentUser && userProjects.length > 0) {
      return userProjects;
    }
    
    if (userProfile?.projects?.length) {
      return userProfile.projects;
    }
    
    return defaultProjects;
  };

  const projectsToShow = getProjectsToShow();

  const shouldShowNoProjectsMessage = currentUser && userProjects.length === 0 && !loading;

  if (loading) {
    return (
      <section className="w-full py-16 bg-background text-foreground">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold mb-8">Projects</h2>
          <div className="text-muted-foreground">Loading projects...</div>
        </div>
      </section>
    );
  }

  return (
    <section id="projects" ref={sectionRef} className="w-full py-16 bg-background text-foreground">
      <div className="max-w-7xl mx-auto px-4 text-center">
        <h2 className="text-4xl font-bold mb-8">Projects</h2>
       
        {shouldShowNoProjectsMessage ? (
          <div className="text-muted-foreground text-lg py-8">
            No projects added yet
          </div>
        ) : projectsToShow.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
            {projectsToShow.map((project, index) => (
              <div key={index} className="bg-card p-6 rounded-2xl shadow-lg max-w-xl mx-auto">
                <img
                  src={project.image || "/fallback.png"}
                  alt={project.title}
                  className="rounded-xl mb-4 w-full h-64 object-cover"
                />
                <h3 className="text-2xl font-semibold mb-2">{project.title}</h3>
                <p className="text-muted-foreground mb-4">{project.description}</p>

                <div className="flex justify-center gap-3 mb-4 flex-wrap">
                  {project.tags?.map((tag, i) => (
                    <span
                      key={i}
                      className="px-2 py-1 text-xs rounded bg-primary/10 text-primary"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        ) : (
          !currentUser && (
            <div className="text-muted-foreground">
              No projects to display
            </div>
          )
        )}
      </div>
    </section>
  );
};

export default ProjectsSection;
