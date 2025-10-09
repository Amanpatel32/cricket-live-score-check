import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import Navigation from "@/components/Navigation";
import ParticleField from "@/components/animations/ParticleField";
import TypingEffect from "@/components/animations/TypingEffect";
import SkillProgress from "@/components/animations/SkillProgress";
import ProjectCard from "@/components/animations/ProjectCard";
import NeuralNetwork from "@/components/animations/NeuralNetwork";
import DataVisualization from "@/components/animations/DataVisualization";
import AIBrain from "@/components/animations/AIBrain";
import {
  Brain,
  Code,
  Database,
  Rocket,
  Award,
  Mail,
  Phone,
  MapPin,
  Linkedin,
  Github,
  Twitter,
  Download,
  Send,
  Calendar,
  Building,
  GraduationCap,
  Coffee
} from "lucide-react";

export default function Index() {
  const [isDark, setIsDark] = useState(() => {
    if (typeof window !== "undefined") {
      const saved = localStorage.getItem("theme");
      if (saved) return saved === "dark";
      return window.matchMedia("(prefers-color-scheme: dark)").matches;
    }
    return true;
  });
  const [isVisible, setIsVisible] = useState(false);

  // Resume Data
  const name = "Roushan Kumar";
  const title = "Data Scientist and AI/ML Engineer";
  const email = "roushanpateldata@gmail.com";
  const linkedin = "https://www.linkedin.com/in/roushan-kumar-063175258";
  const github = "https://github.com/webcoder123";
  const location = "India";
  const summary = `Data Science & AI/ML enthusiast with 1.3 years of hands-on and internship experience. Proficient in Machine learning, Deep learning and GenAI, predictive modeling, and data visualization. Skilled in turning complex data into actionable insights to drive innovation and support strategic decisions. Passionate about applying AI technologies to real-world business challenges.`;

  const skills = [
    { name: "Python", level: 95, color: "#3776ab", category: "Programming Languages" },
    { name: "MySQL", level: 85, color: "#00758F", category: "Database" },
    { name: "NumPy", level: 90, color: "#013243", category: "Libraries" },
    { name: "Pandas", level: 90, color: "#150458", category: "Libraries" },
    { name: "Scikit-learn", level: 88, color: "#F7931E", category: "Libraries" },
    { name: "OpenCV", level: 80, color: "#5C3EE8", category: "Libraries" },
    { name: "Matplotlib", level: 85, color: "#11557C", category: "Libraries" },
    { name: "TensorFlow", level: 80, color: "#FF6F00", category: "Libraries" },
    { name: "Seaborn", level: 80, color: "#39A7D0", category: "Libraries" },
    { name: "Power BI", level: 80, color: "#F2C811", category: "Visualization" },
    { name: "Streamlit", level: 75, color: "#FF4B4B", category: "Deployment" },
    { name: "Flask", level: 70, color: "#000000", category: "Deployment" },
    { name: "VS Code", level: 90, color: "#007ACC", category: "Tools" },
    { name: "Google Colab", level: 85, color: "#F9AB00", category: "Tools" },
    { name: "Git/GitHub", level: 85, color: "#181717", category: "Tools" },
    { name: "Spyder", level: 70, color: "#3E3E3E", category: "Tools" },
    { name: "Sweetviz", level: 70, color: "#FFB300", category: "EDA & Visualization" },
    { name: "YData Profiling", level: 70, color: "#FFB300", category: "EDA & Visualization" },
    { name: "Tableau", level: 70, color: "#E97627", category: "Visualization" },
    { name: "Excel", level: 70, color: "#217346", category: "Visualization" },
    { name: "PowerPoint", level: 70, color: "#D35230", category: "Visualization" },
  ];

  const languages = [
    { name: "Hindi", level: "Native" },
    { name: "English", level: "Proficient" }
  ];

  const experiences = [
    {
      company: "AISPRY",
      position: "Junior Data Scientist Intern",
      period: "Jan 2025 – Jun 2025",
      description: "Designed and deployed four real-world AI/ML solutions, including two computer vision projects. Developed a workplace safety monitoring system using YOLOv11 for real-time object detection, and built a liver damage detection system using Deep learning models such as DenseNet121, ResNet50, ResNet101, ResNet152, and VGG16. Implemented an energy optimization system for steel plants, following a complete end-to-end ML pipeline. Utilized Python, Streamlit, NLP, and Google Gemini API.",
      technologies: ["Python", "Streamlit", "NLP", "Google Gemini API", "YOLOv11", "DenseNet121", "ResNet50", "ResNet101", "ResNet152", "VGG16"]
    },
    {
      company: "Contechub, Jaipur",
      position: "Data Analyst (Remote)",
      period: "Feb 2024 – Jul 2024",
      description: "Analyzed datasets using Python, SQL, and Power BI; built KPI dashboards and automated data pipelines. Performed EDA and wrote SQL queries for data extraction and analysis. Conducted data cleaning and visualization and automated reports using Power BI.",
      technologies: ["Python", "SQL", "Power BI"]
    },
    {
      company: "Krati Tech.AI, Kanpur",
      position: "AI/ML Intern",
      period: "Jun 2025 – Present",
      description: "Generated a Computer Vision Segmentation Model to detect defects like cracks and potholes from images of roads, buildings, or pipelines. Contributed to the UPSIDA AI Assistant (UP Government project) by integrating LLMs, RAG, Lang Chain, and Agentic AI, with backend APIs via Fast API and deployed the solution using Streamlit.",
      technologies: ["Computer Vision", "LLMs", "RAG", "LangChain", "Agentic AI", "FastAPI", "Streamlit"]
    }
  ];

  const projects = [
    {
      id: "1",
      title: "AI-Driven Liver Damage Detection",
      githubUrl: "https://github.com/webcoder123/liver-damage-detection",
      description: "AI-driven analysis of histopathology images and patient data to reduce human errors and improve diagnostic efficiency using DenseNet121, ResNet50, ResNet101, ResNet152, VGG16.",
      tags: ["Python", "Deep Learning", "Computer Vision", "DenseNet121", "ResNet50", "ResNet101", "ResNet152", "VGG16"],
      image: "/placeholder.svg"
    },
    {
      id: "2",
      title: "Optimization of Energy Consumption in Steel Manufacturing Plants using ML",
      githubUrl: "https://github.com/webcoder123/steel-energy-optimization",
      description: "Optimized steel grade selection using ML models (Logistic Regression, Random Forest, SVM, XGBoost) to improve accuracy, decision-making, and production quality.",
      tags: ["Python", "ML", "Logistic Regression", "Random Forest", "SVM", "XGBoost", "Pandas", "NumPy", "Scikit-Learn", "SQL", "Power BI", "Streamlit"],
      image: "/placeholder.svg"
    },
    {
      id: "3",
      title: "AI-Based Workplace Compliance & Safety Optimization",
      githubUrl: "https://github.com/webcoder123/workplace-safety-optimization",
      description: "Automated safety monitoring with AI-based solutions using Roboflow (Object Detection), YOLOv11 (Pose Estimation) for real-time safety monitoring.",
      tags: ["Python", "CNN", "Object Detection", "Roboflow", "YOLOv11", "Streamlit"],
      image: "/placeholder.svg"
    }
  ];

  const certifications = [
    {
      name: "Professional Program in Data Science & AI",
      issuer: "Aispry, 360DigiTMG, Hyderabad",
      period: "Aug 2024 to Jul 2025"
    },
    {
      name: "Certificate of Data Science",
      issuer: "NASSCOM",
      period: "LINK"
    },
    {
      name: "Data Analyst Bootcamp 3.0",
      issuer: "Codebasic, United States"
    }
  ];

  const education = [
    {
      degree: "BCA (Bachelor of Computer Applications)",
      institution: "VKSU, Arrah, Bihar",
      period: "May 2024"
    },
    {
      degree: "I.Sc.(PCM)",
      institution: "SS High School Jagdishpur, Bihar",
      period: "June 2020"
    },
    {
      degree: "Bihar High School",
      institution: "SS High School Jagdishpur, Bihar",
      period: "June 2018"
    }
  ];


  const toggleTheme = () => {
    setIsDark((prev) => !prev);
  };

  useEffect(() => {
    setIsVisible(true);
  }, []);

  useEffect(() => {
    document.documentElement.classList.toggle("dark", isDark);
    localStorage.setItem("theme", isDark ? "dark" : "light");
  }, [isDark]);

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navigation toggleTheme={toggleTheme} isDark={isDark} />

      {/* Hero Section */}
      <section id="home" className="relative min-h-screen flex items-center justify-center px-4 sm:px-6 lg:px-8" >
        <ParticleField />


        {/* Background Effects */}
        <div className="absolute inset-0 bg-neural-pattern opacity-20" />
        <div className="absolute inset-0 bg-gradient-to-br from-background via-background/95 to-background/90" />

        <div className="relative z-10 text-center max-w-6xl mx-auto">
          <div className={`transition-all duration-1000 transform ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}>
            <div className="mb-6">
              <Badge variant="secondary" className="mb-4 px-4 py-2 text-sm bg-gradient-to-r from-neural-500/20 to-data-500/20 border-neural-400/30">
                <Coffee className="w-4 h-4 mr-2" />
                Available for Work
              </Badge>
            </div>


            <h1 className="text-4xl sm:text-6xl lg:text-7xl font-bold mb-6 leading-tight">
              Hi, I'm{" "}
              <span className="bg-gradient-to-r from-neural-400 via-data-400 to-algorithm-400 bg-clip-text text-transparent">
                Roushan kumar
              </span>
            </h1>

            <div className="text-2xl sm:text-3xl lg:text-4xl font-semibold mb-6 h-16 flex items-center justify-center">
              <TypingEffect
                texts={[
                  "Full Stack Developer",
                  "AI/ML Engineer",
                  "Data Scientist",
                  "Problem Solver"
                ]}
                className="bg-gradient-to-r from-neural-400 to-data-400 bg-clip-text text-transparent"
              />
            </div>

            <p className="text-xl sm:text-2xl text-muted-foreground mb-8 max-w-3xl mx-auto leading-relaxed">
              I craft intelligent solutions that bridge the gap between complex data and meaningful insights,
              building the future with code and creativity.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
              <a href="/AI.pdf" download="AI.pdf">
                <Button size="lg" className="group bg-gradient-to-r from-neural-500 to-neural-600 hover:from-neural-600 hover:to-neural-700 text-white px-8 py-6 text-lg">
                  <Download className="w-5 h-5 mr-2 group-hover:scale-110 transition-transform" />
                  Download Resume
                </Button>
              </a>
              <Button variant="outline" size="lg" className="border-neural-400/30 hover:bg-neural-400/10 px-8 py-6 text-lg">
                <Mail className="w-5 h-5 mr-2" />
                Get In Touch
              </Button>
            </div>

            {/* Social Links */}
            <div className="flex justify-center space-x-6">
              {[
                { icon: Github, href: "#", label: "GitHub" },
                { icon: Linkedin, href: "#", label: "LinkedIn" },
                { icon: Twitter, href: "#", label: "Twitter" }
              ].map(({ icon: Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  className="p-3 rounded-full bg-slate-800/30 hover:bg-neural-500/20 border border-slate-700/30 hover:border-neural-400/30 transition-all duration-300 group"
                  aria-label={label}
                >
                  <Icon className="w-5 h-5 text-muted-foreground group-hover:text-neural-400 transition-colors" />
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Education Section */}
        <section id="education" className="py-20 px-4 sm:px-6 lg:px-8">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6 bg-gradient-to-r from-neural-400 to-data-400 bg-clip-text text-transparent">
                Education
              </h2>
              <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
                Academic background and qualifications
              </p>
            </div>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {education.map((edu, idx) => (
                <Card key={idx} className="bg-gradient-to-r from-slate-900/40 to-slate-800/40 border-slate-700/30">
                  <CardHeader>
                    <GraduationCap className="w-6 h-6 text-neural-400 mb-2" />
                    <CardTitle className="text-lg">{edu.degree}</CardTitle>
                    <CardDescription className="text-neural-400 font-medium">{edu.institution}</CardDescription>
                    <div className="flex items-center space-x-2 text-sm text-muted-foreground mt-2">
                      <Calendar className="w-4 h-4" />
                      <span>{edu.period}</span>
                    </div>
                  </CardHeader>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Certifications Section */}
        <section id="certifications" className="py-20 px-4 sm:px-6 lg:px-8 bg-slate-900/20">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6 bg-gradient-to-r from-neural-400 to-data-400 bg-clip-text text-transparent">
                Certifications
              </h2>
              <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
                Professional certifications and achievements
              </p>
            </div>
          </div>
        </section>

        {/* About Section */}
        <section id="about" className="py-20 px-4 sm:px-6 lg:px-8 relative">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6 bg-gradient-to-r from-neural-400 to-data-400 bg-clip-text text-transparent">
                About Me
              </h2>
              <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
                Passionate about transforming ideas into intelligent solutions
              </p>
            </div>

            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div className="space-y-6">
                <p className="text-lg text-muted-foreground leading-relaxed">
                  With over 5 years of experience in full-stack development and a deep passion for artificial intelligence,
                  I specialize in creating scalable applications that solve real-world problems.
                </p>

                <p className="text-lg text-muted-foreground leading-relaxed">
                  My journey in tech started with a curiosity about how data can tell stories. Today, I build applications
                  that not only process data but transform it into actionable insights that drive business decisions.
                </p>

                <div className="grid grid-cols-2 gap-6 mt-8">
                  {[
                    { icon: Code, label: "5+ Years Experience", description: "Building scalable applications" },
                    { icon: Brain, label: "AI/ML Projects", description: "Deployed in production" },
                    { icon: Database, label: "Data Processing", description: "Billions of records handled" },
                    { icon: Award, label: "Certified Developer", description: "AWS & Google Cloud" }
                  ].map(({ icon: Icon, label, description }) => (
                    <div key={label} className="text-center group">
                      <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-gradient-to-r from-neural-500/20 to-data-500/20 mb-3 group-hover:scale-110 transition-transform">
                        <Icon className="w-6 h-6 text-neural-400" />
                      </div>
                      <h3 className="font-semibold text-foreground">{label}</h3>
                      <p className="text-sm text-muted-foreground">{description}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="space-y-6">
                <AIBrain />
                <Card className="bg-gradient-to-r from-slate-900/40 to-slate-800/40 border-slate-700/30">
                  <CardContent className="p-6">
                    <h3 className="text-lg font-semibold mb-4">Currently Learning</h3>
                    <div className="space-y-3">
                      {["Advanced Deep Learning", "Blockchain Development", "GraphQL", "Rust Programming"].map((skill) => (
                        <div key={skill} className="flex items-center space-x-3">
                          <div className="w-2 h-2 bg-neural-400 rounded-full animate-pulse" />
                          <span className="text-muted-foreground">{skill}</span>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </section>

        {/* Skills Section */}
        <section id="skills" className="py-20 px-4 sm:px-6 lg:px-8 bg-slate-900/20">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6 bg-gradient-to-r from-neural-400 to-data-400 bg-clip-text text-transparent">
                Technical Skills
              </h2>
              <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
                Expertise across the full technology stack
              </p>
            </div>

            <div className="grid lg:grid-cols-2 gap-12">
              <div>
                <SkillProgress skills={skills} />
              </div>
              <div className="space-y-6">
                <NeuralNetwork />
                <DataVisualization />
              </div>
            </div>
          </div>
        </section>

        {/* Projects Section */}
        <section id="projects" className="py-20 px-4 sm:px-6 lg:px-8">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6 bg-gradient-to-r from-neural-400 to-data-400 bg-clip-text text-transparent">
                Featured Projects
              </h2>
              <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
                Showcasing innovative solutions and creative problem-solving
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {projects.map((project, index) => (
                <ProjectCard key={project.id} project={project} index={index} />
              ))}
            </div>
          </div>
        </section>

        {/* Experience Section */}
        <section id="experience" className="py-20 px-4 sm:px-6 lg:px-8 bg-slate-900/20">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6 bg-gradient-to-r from-neural-400 to-data-400 bg-clip-text text-transparent">
                Experience
              </h2>
              <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
                Professional journey and key milestones
              </p>
            </div>

            <div className="relative">
              {/* Timeline line */}
              <div className="absolute left-1/2 transform -translate-x-1/2 w-0.5 h-full bg-gradient-to-b from-neural-400 to-data-400 opacity-30" />

              <div className="space-y-12">
                {experiences.map((exp, index) => (
                  <div key={index} className={`flex items-center ${index % 2 === 0 ? 'lg:flex-row' : 'lg:flex-row-reverse'}`}>
                    <div className={`w-full lg:w-5/12 ${index % 2 === 0 ? 'lg:pr-8' : 'lg:pl-8'}`}>
                      <Card className="bg-gradient-to-r from-slate-900/40 to-slate-800/40 border-slate-700/30 hover:border-neural-400/50 transition-all duration-300">
                        <CardHeader>
                          <div className="flex items-center space-x-3 mb-2">
                            <Building className="w-5 h-5 text-neural-400" />
                            <CardTitle className="text-xl">{exp.company}</CardTitle>
                          </div>
                          <CardDescription className="text-neural-400 font-medium">
                            {exp.position}
                          </CardDescription>
                          <div className="flex items-center space-x-2 text-sm text-muted-foreground">
                            <Calendar className="w-4 h-4" />
                            <span>{exp.period}</span>
                          </div>
                        </CardHeader>
                        <CardContent>
                          <p className="text-muted-foreground mb-4">{exp.description}</p>
                          <div className="flex flex-wrap gap-2">
                            {exp.technologies.map((tech) => (
                              <Badge key={tech} variant="secondary" className="text-xs">
                                {tech}
                              </Badge>
                            ))}
                          </div>
                        </CardContent>
                      </Card>
                    </div>

                    {/* Timeline dot */}
                    <div className="hidden lg:flex w-2/12 justify-center">
                      <div className="w-4 h-4 bg-gradient-to-r from-neural-400 to-data-400 rounded-full border-4 border-background shadow-lg" />
                    </div>

                    <div className="hidden lg:block w-5/12" />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Contact Section */}
        <section id="contact" className="py-20 px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6 bg-gradient-to-r from-neural-400 to-data-400 bg-clip-text text-transparent">
                Get In Touch
              </h2>
              <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
                Let's discuss your next project or collaboration opportunity
              </p>
            </div>

            <div className="grid lg:grid-cols-2 gap-12">
              <div className="space-y-6">
                <Card className="bg-gradient-to-r from-slate-900/40 to-slate-800/40 border-slate-700/30">
                  <CardContent className="p-6">
                    <h3 className="text-xl font-semibold mb-6">Contact Information</h3>
                    <div className="space-y-4">
                      {[
                        { icon: Mail, label: "Email", value: "aman@example.com" },
                        { icon: Phone, label: "Phone", value: "+1 (555) 123-4567" },
                        { icon: MapPin, label: "Location", value: "San Francisco, CA" }
                      ].map(({ icon: Icon, label, value }) => (
                        <div key={label} className="flex items-center space-x-4">
                          <div className="p-3 rounded-lg bg-gradient-to-r from-neural-500/20 to-data-500/20">
                            <Icon className="w-5 h-5 text-neural-400" />
                          </div>
                          <div>
                            <p className="text-sm text-muted-foreground">{label}</p>
                            <p className="text-foreground font-medium">{value}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </div>

              <Card className="bg-gradient-to-r from-slate-900/40 to-slate-800/40 border-slate-700/30">
                <CardContent className="p-6">
                  <h3 className="text-xl font-semibold mb-6">Send Message</h3>
                  <form className="space-y-4">
                    <div className="grid grid-cols-2 gap-4">
                      <Input placeholder="Your Name" className="bg-slate-800/50 border-slate-700/30" />
                      <Input placeholder="Your Email" className="bg-slate-800/50 border-slate-700/30" />
                    </div>
                    <Input placeholder="Subject" className="bg-slate-800/50 border-slate-700/30" />
                    <Textarea
                      placeholder="Your Message"
                      rows={5}
                      className="bg-slate-800/50 border-slate-700/30 resize-none"
                    />
                    <Button className="w-full bg-gradient-to-r from-neural-500 to-data-500 hover:from-neural-600 hover:to-data-600 group">
                      <Send className="w-4 h-4 mr-2 group-hover:translate-x-1 transition-transform" />
                      Send Message
                    </Button>
                  </form>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* Footer */}
        <footer className="py-8 px-4 sm:px-6 lg:px-8 border-t border-slate-700/30">
          <div className="max-w-7xl mx-auto text-center">
            <p className="text-muted-foreground">
              © 2024 Aman Patel. Built with ❤️ using React & TypeScript
            </p>
          </div>
        </footer>
    </div>
  );
}
