import { useState, useEffect } from "react";
import { getAuth, onAuthStateChanged } from "firebase/auth";
import { getFirestore, doc, getDoc } from "firebase/firestore";
import { cn } from "../lib/utils";


const defaultSkills = [
  {name: "HTML/CSS", level: 90, category: "Skills"},
  {name: "Javascript", level: 80, category: "Skills"},
  {name: "React", level: 75, category: "Skills"},
  {name: "Tailwind CSS", level: 75, category: "Skills"},

  {name: "Node.js", level: 60, category: "Skills"},
  {name: "MySQL", level: 60, category: "Skills"},

  {name: "Figma", level: 90, category: "Tools"},
  {name: "VS Code", level: 90, category: "Tools"},
  {name: "Git/Github", level: 70, category: "Tools"},
];

const categories = ["all", "Skills", "Tools"];


export const SkillsSection = () => {
  const [activeCategory, setActiveCategory] = useState("all");
  const [skills, setSkills] = useState(defaultSkills);
  const [loading, setLoading] = useState(true);
  const [user, setUser] = useState(null);

  useEffect(() => {
    const auth = getAuth();
    const unsubscribe = onAuthStateChanged(auth, async (firebaseUser) => {
      setUser(firebaseUser);
      if (firebaseUser) {

        const db = getFirestore();
        const userDoc = await getDoc(doc(db, "users", firebaseUser.uid));
        const userData = userDoc.exists() ? userDoc.data() : null;
        const allSkills = userData?.portfolio?.allSkills;
        if (Array.isArray(allSkills) && allSkills.length > 0) {
          setSkills(allSkills);
        } else {
          setSkills(defaultSkills);
        }
      } else {
        setSkills(defaultSkills);
      }
      setLoading(false);
    });
    return () => unsubscribe();
  }, []);

  const filteredSkills = skills.filter(
    (skill) => {
      if (activeCategory === "all") return true;
   
      const cat = (skill.category || '').toLowerCase();
      const act = activeCategory.toLowerCase();
      if (act === 'skills' || act === 'skill') return cat === 'skills' || cat === 'skill';
      if (act === 'tools' || act === 'tool') return cat === 'tools' || cat === 'tool';
      return cat === act;
    }
  );

  return (
    <section id="skills" className="py-24 px-4 relative bg-secondary/30">
      <div className="container mx-auto max-w-5xl">
        <div className="flex justify-between items-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-center w-full">
            My <span className="text-primary"> Skills </span>
          </h2>
          
        </div>

        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {categories.map((category, key) => (
            <button
              key={key}
              onClick={() => setActiveCategory(category)}
              className={cn(
                "px-5 py-2 rounded-full transition-colors duration-300 capitalize",
                activeCategory === category
                  ? "bg-primary text-primary-foreground"
                  : "bg-secondary/70 text-foreground hover:bg-secondary"
              )}
            >
              {category}
            </button>
          ))}
        </div>

        {loading ? (
          <div className="text-center py-12 text-muted-foreground">Loading skills...</div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredSkills.map((skill, key) => (
              <div
                key={key}
                className="bg-card p-6 rounded-lg shadow-xs card-hover"
              >
                <div className="text-left mb-4">
                  <h3 className="font-semibold text-lg"> {skill.name} </h3>
                </div>
                <div className="w-full bg-secondary/50 h-2 rounded-full overflow-hidden">
                  <div
                    className="bg-primary h-2 rounded-full origin-left animate-[grow_1.5s_ease-out]"
                    style={{ width: skill.level + "%" }}
                  />
                </div>
                <div className="text-right mt-1">
                  <span className="text-sm text-muted-foreground">{skill.level}%</span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
};