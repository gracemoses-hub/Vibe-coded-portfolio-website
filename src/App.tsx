import { useState, useEffect, type FormEvent, type FC } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Github, 
  ExternalLink, 
  Code2, 
  Cpu, 
  Globe, 
  Mail, 
  User, 
  Layers, 
  Moon, 
  Sun,
  Send,
  CheckCircle2,
  Phone,
  GraduationCap,
  BookOpen
} from 'lucide-react';

// --- Components ---

const Navbar = () => {
  const [isDark, setIsDark] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleTheme = () => {
    setIsDark(!isDark);
    document.documentElement.classList.toggle('dark');
  };

  const navLinks = [
    { name: 'About', href: '#about' },
    { name: 'Education', href: '#education' },
    { name: 'Projects', href: '#projects' },
    { name: 'Skills', href: '#skills' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <nav className={`fixed top-0 w-full z-50 transition-all duration-300 ${scrolled ? 'py-4 glass shadow-lg' : 'py-6 bg-transparent'}`}>
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
        <a href="#" className="text-xl font-bold tracking-tighter">
          DEV<span className="text-emerald-500">PROOF</span>
        </a>
        
        <div className="hidden md:flex items-center space-x-8">
          {navLinks.map((link) => (
            <a 
              key={link.name} 
              href={link.href} 
              className="text-sm font-medium hover:text-emerald-500 transition-colors"
            >
              {link.name}
            </a>
          ))}
          <button 
            onClick={toggleTheme}
            className="p-2 rounded-full hover:bg-neutral-200 dark:hover:bg-neutral-800 transition-colors"
            aria-label="Toggle theme"
          >
            {isDark ? <Sun size={20} /> : <Moon size={20} />}
          </button>
        </div>

        {/* Mobile Toggle Only */}
        <div className="md:hidden flex items-center">
           <button 
            onClick={toggleTheme}
            className="p-2 rounded-full hover:bg-neutral-200 dark:hover:bg-neutral-800 transition-colors"
          >
            {isDark ? <Sun size={20} /> : <Moon size={20} />}
          </button>
        </div>
      </div>
    </nav>
  );
};

const Hero = () => {
  const [text, setText] = useState('');
  const fullText = "Hi, I'm Grace Moses, I build high-performance web apps using React & AI.";
  
  useEffect(() => {
    let i = 0;
    const interval = setInterval(() => {
      setText(fullText.slice(0, i));
      i++;
      if (i > fullText.length) clearInterval(interval);
    }, 50);
    return () => clearInterval(interval);
  }, []);

  return (
    <section id="about" className="min-h-screen flex items-center pt-20 px-6">
      <div className="max-w-7xl mx-auto w-full">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="max-w-3xl"
        >
          <span className="text-emerald-500 font-mono text-sm mb-4 block tracking-widest uppercase">Available for hire</span>
          <h1 className="text-5xl md:text-7xl font-bold tracking-tight mb-6 leading-tight">
            Crafting digital <br /> 
            <span className="text-neutral-400">experiences that matter.</span>
          </h1>
          <p className="text-xl md:text-2xl text-neutral-600 dark:text-neutral-400 mb-8 h-16 typing-cursor">
            {text}
          </p>
          <div className="flex space-x-4">
            <a href="#projects" className="px-8 py-4 bg-neutral-900 dark:bg-neutral-50 text-neutral-50 dark:text-neutral-900 rounded-full font-medium hover:scale-105 transition-transform">
              View My Work
            </a>
            <a href="#contact" className="px-8 py-4 border border-neutral-200 dark:border-neutral-800 rounded-full font-medium hover:bg-neutral-100 dark:hover:bg-neutral-900 transition-colors">
              Get in Touch
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

interface Project {
  title: string;
  description: string;
  image: string;
  tags: string[];
  demo: string;
  github: string;
}

const Education = () => {
  const degrees = [
    {
      title: "Bsc in Software Engineering",
      institution: "American University of Nigeria",
      year: "2018 - 2022",
      description: "Focused on software architecture, algorithms, and full-stack development."
    },
    {
      title: "Msc in Data Science",
      institution: "University of Toronto",
      year: "2022 - 2023",
      description: "Specialized in big data analytics, statistical modeling, and data visualization."
    },
    {
      title: "Msc in AI",
      institution: "University of Alberta",
      year: "2023 - 2024",
      description: "Advanced research in neural networks, natural language processing, and machine learning."
    }
  ];

  return (
    <section id="education" className="py-24 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="mb-16">
          <h2 className="text-3xl md:text-5xl font-bold mb-4 tracking-tight">Academic Journey</h2>
          <p className="text-neutral-600 dark:text-neutral-400 max-w-2xl">
            My educational background has provided me with a strong theoretical foundation and practical expertise in modern computing.
          </p>
        </div>
        <div className="space-y-8">
          {degrees.map((degree, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="p-8 rounded-2xl border border-neutral-200 dark:border-neutral-800 flex flex-col md:flex-row md:items-center justify-between group hover:border-emerald-500/50 transition-colors"
            >
              <div className="flex items-start space-x-6">
                <div className="p-4 bg-emerald-500/10 text-emerald-500 rounded-xl">
                  <GraduationCap size={24} />
                </div>
                <div>
                  <h3 className="text-xl font-bold group-hover:text-emerald-500 transition-colors">{degree.title}</h3>
                  <p className="text-neutral-500 font-medium">{degree.institution}</p>
                  <p className="text-sm text-neutral-400 mt-2 max-w-xl">{degree.description}</p>
                </div>
              </div>
              <div className="mt-4 md:mt-0 text-neutral-400 font-mono text-sm whitespace-nowrap">
                {degree.year}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const ProjectCard: FC<{ project: Project }> = ({ project }) => {
  return (
    <motion.div 
      whileHover={{ y: -10 }}
      className="glass rounded-2xl overflow-hidden flex flex-col h-full group"
    >
      <div className="relative aspect-video overflow-hidden">
        <img 
          src={project.image} 
          alt={project.title} 
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center space-x-4">
          <a href={project.demo} className="p-3 bg-white text-black rounded-full hover:scale-110 transition-transform">
            <ExternalLink size={20} />
          </a>
          <a href={project.github} className="p-3 bg-white text-black rounded-full hover:scale-110 transition-transform">
            <Github size={20} />
          </a>
        </div>
      </div>
      <div className="p-6 flex flex-col flex-grow">
        <div className="flex flex-wrap gap-2 mb-4">
          {project.tags.map((tag: string) => (
            <span key={tag} className="text-[10px] font-bold uppercase tracking-wider px-2 py-1 bg-emerald-500/10 text-emerald-500 rounded">
              {tag}
            </span>
          ))}
        </div>
        <h3 className="text-xl font-bold mb-2">{project.title}</h3>
        <p className="text-neutral-600 dark:text-neutral-400 text-sm mb-6 flex-grow">
          {project.description}
        </p>
        <div className="flex items-center justify-between mt-auto">
          <a href={project.demo} className="text-sm font-semibold flex items-center hover:text-emerald-500 transition-colors">
            Live Demo <ExternalLink size={14} className="ml-1" />
          </a>
          <a href={project.github} className="text-neutral-400 hover:text-neutral-900 dark:hover:text-white transition-colors">
            <Github size={18} />
          </a>
        </div>
      </div>
    </motion.div>
  );
};

const Projects = () => {
  const projects: Project[] = [
    {
      title: "Academic Excellence",
      description: "Celebrating the milestone of graduating with a degree in Computer Science, representing a strong foundation in technical theory and practice.",
      image: "/3349a30a3bb1696ee9f4622474f44066.jpg",
      tags: ["Education", "Milestone"],
      demo: "#",
      github: "#"
    },
    {
      title: "Professional Coding",
      description: "Hands-on software engineering, building robust and scalable applications with a focus on clean code and efficient algorithms.",
      image: "/8f2a3d23dfa69fac3ea1049de228c4ed.jpg",
      tags: ["Development", "React"],
      demo: "#",
      github: "#"
    },
    {
      title: "AI Chatbot Architecture",
      description: "Developing intelligent conversational agents and AI-driven interfaces that provide seamless user interactions and smart responses.",
      image: "/65da347e96c4bd2be0e8ee6852228e6a.jpg",
      tags: ["AI", "Chatbot", "NLP"],
      demo: "#",
      github: "#"
    }
  ];

  return (
    <section id="projects" className="py-24 px-6 bg-neutral-100/50 dark:bg-neutral-900/20">
      <div className="max-w-7xl mx-auto">
        <div className="mb-16">
          <h2 className="text-3xl md:text-5xl font-bold mb-4 tracking-tight">Proof of Work</h2>
          <p className="text-neutral-600 dark:text-neutral-400 max-w-2xl">
            A selection of projects that demonstrate my ability to solve complex problems and deliver high-quality code.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, idx) => (
            <ProjectCard key={idx} project={project} />
          ))}
        </div>
      </div>
    </section>
  );
};

const Skills = () => {
  const skillGroups = [
    {
      title: "Frontend",
      icon: <Globe className="text-emerald-500" />,
      skills: ["React", "TypeScript", "Tailwind CSS", "Framer Motion", "Next.js"]
    },
    {
      title: "Backend",
      icon: <Cpu className="text-emerald-500" />,
      skills: ["Node.js", "Express", "PostgreSQL", "Redis", "GraphQL"]
    },
    {
      title: "Tools & AI",
      icon: <Layers className="text-emerald-500" />,
      skills: ["Git", "Docker", "Gemini API", "Vercel", "AWS"]
    }
  ];

  return (
    <section id="skills" className="py-24 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="mb-16 text-center">
          <h2 className="text-3xl md:text-5xl font-bold mb-4 tracking-tight">Technical Arsenal</h2>
          <p className="text-neutral-600 dark:text-neutral-400 mx-auto max-w-xl">
            My tech stack is focused on performance, scalability, and modern user experiences.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {skillGroups.map((group, idx) => (
            <div key={idx} className="p-8 rounded-2xl border border-neutral-200 dark:border-neutral-800 hover:border-emerald-500/50 transition-colors">
              <div className="mb-6">{group.icon}</div>
              <h3 className="text-xl font-bold mb-6">{group.title}</h3>
              <div className="flex flex-wrap gap-3">
                {group.skills.map((skill) => (
                  <span key={skill} className="px-4 py-2 bg-neutral-100 dark:bg-neutral-900 rounded-full text-sm font-medium">
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Contact = () => {
  const [status, setStatus] = useState<'idle' | 'sending' | 'success'>('idle');
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setStatus('sending');
    // Simulate API call
    setTimeout(() => {
      setStatus('success');
      setFormData({ name: '', email: '', message: '' });
      setTimeout(() => setStatus('idle'), 3000);
    }, 1500);
  };

  return (
    <section id="contact" className="py-24 px-6 bg-neutral-900 text-white">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16">
        <div>
          <h2 className="text-3xl md:text-5xl font-bold mb-6 tracking-tight">Let's build <br />something great.</h2>
          <p className="text-neutral-400 mb-12 max-w-md">
            I'm always open to discussing new projects, creative ideas or opportunities to be part of your visions.
          </p>
          <div className="space-y-6">
            <div className="flex items-center space-x-4">
              <div className="p-3 bg-neutral-800 rounded-lg"><Mail size={20} /></div>
              <div>
                <p className="text-xs text-neutral-500 uppercase font-bold tracking-widest">Email Me</p>
                <p className="text-lg">grace.moses@aun.edu.ng</p>
              </div>
            </div>
            <div className="flex items-center space-x-4">
              <div className="p-3 bg-neutral-800 rounded-lg"><Phone size={20} /></div>
              <div>
                <p className="text-xs text-neutral-500 uppercase font-bold tracking-widest">Call Me</p>
                <p className="text-lg">+23481408214</p>
              </div>
            </div>
            <div className="flex items-center space-x-4">
              <div className="p-3 bg-neutral-800 rounded-lg"><User size={20} /></div>
              <div>
                <p className="text-xs text-neutral-500 uppercase font-bold tracking-widest">Based In</p>
                <p className="text-lg">Nigeria</p>
              </div>
            </div>
          </div>
        </div>

        <div className="glass p-8 rounded-3xl border-white/5">
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-xs font-bold uppercase tracking-widest text-neutral-500">Name</label>
                <input 
                  required
                  type="text" 
                  value={formData.name}
                  onChange={(e) => setFormData({...formData, name: e.target.value})}
                  className="w-full bg-neutral-800/50 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-emerald-500 transition-colors"
                  placeholder="John Doe"
                />
              </div>
              <div className="space-y-2">
                <label className="text-xs font-bold uppercase tracking-widest text-neutral-500">Email</label>
                <input 
                  required
                  type="email" 
                  value={formData.email}
                  onChange={(e) => setFormData({...formData, email: e.target.value})}
                  className="w-full bg-neutral-800/50 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-emerald-500 transition-colors"
                  placeholder="john@example.com"
                />
              </div>
            </div>
            <div className="space-y-2">
              <label className="text-xs font-bold uppercase tracking-widest text-neutral-500">Message</label>
              <textarea 
                required
                rows={4}
                value={formData.message}
                onChange={(e) => setFormData({...formData, message: e.target.value})}
                className="w-full bg-neutral-800/50 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-emerald-500 transition-colors resize-none"
                placeholder="Tell me about your project..."
              />
            </div>
            <button 
              disabled={status !== 'idle'}
              className="w-full py-4 bg-emerald-500 hover:bg-emerald-600 text-white rounded-xl font-bold transition-all flex items-center justify-center space-x-2 disabled:opacity-50"
            >
              {status === 'idle' && <><Send size={18} /> <span>Send Message</span></>}
              {status === 'sending' && <div className="animate-spin rounded-full h-5 w-5 border-2 border-white border-t-transparent" />}
              {status === 'success' && <><CheckCircle2 size={18} /> <span>Message Sent!</span></>}
            </button>
          </form>
        </div>
      </div>
    </section>
  );
};

const Footer = () => {
  return (
    <footer className="py-12 px-6 border-t border-neutral-200 dark:border-neutral-800">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center">
        <p className="text-sm text-neutral-500 mb-4 md:mb-0">
          © {new Date().getFullYear()} Grace Moses. Built with React & Tailwind.
        </p>
        <div className="flex space-x-6">
          <a href="#" className="text-neutral-500 hover:text-neutral-900 dark:hover:text-white transition-colors"><Github size={20} /></a>
          <a href="#" className="text-neutral-500 hover:text-neutral-900 dark:hover:text-white transition-colors"><ExternalLink size={20} /></a>
          <a href="#" className="text-neutral-500 hover:text-neutral-900 dark:hover:text-white transition-colors"><Mail size={20} /></a>
        </div>
      </div>
    </footer>
  );
};

export default function App() {
  return (
    <div className="selection:bg-emerald-500/30">
      <Navbar />
      <main>
        <Hero />
        <Education />
        <Projects />
        <Skills />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
