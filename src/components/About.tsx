import "./styles/About.css";

const skillCategories = [
  {
    title: "Languages",
    items: ["C", "C++", "Python", "JavaScript", "TypeScript", "HTML", "CSS"],
  },
  {
    title: "Frontend",
    items: ["React", "Next.js", "React Native", "Expo", "Tailwind CSS"],
  },
  {
    title: "Backend / Data",
    items: ["Node.js", "Supabase", "MySQL"],
  },
  {
    title: "3D / Graphics",
    items: ["WebGL", "Three.js", "React Three Fiber", "Blender"],
  },
  {
    title: "Tools",
    items: ["Git", "GitHub", "VS Code"],
  },
];

const About = () => {
  return (
    <div className="about-section" id="about">
      <div className="about-container">
        <div className="about-me">
          <h3 className="title">About Me</h3>
          <p className="para">
            I am a Computer Science student passionate about building full-stack web, mobile, and interactive 3D applications. With strong foundations in C, C++, Python, JavaScript, and TypeScript, I work across modern frontend frameworks like React, Next.js, React Native, and Expo alongside backends powered by Node.js, Supabase, and MySQL.
          </p>
          <p className="para">
            I also enjoy crafting immersive 3D experiences with WebGL, Three.js, React Three Fiber, and Blender, and turning complex problems into clean, responsive, real-world products.
          </p>
        </div>
        <div className="about-skills">
          <h3 className="title">Skills</h3>
          <div className="skills-grid">
            {skillCategories.map((category) => (
              <div className="skill-group" key={category.title}>
                <h4>{category.title}</h4>
                <div className="skill-tags">
                  {category.items.map((item) => (
                    <span className="skill-tag" key={item}>
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;
