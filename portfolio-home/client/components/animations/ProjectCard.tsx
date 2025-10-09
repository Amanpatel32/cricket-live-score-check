import { useState, useRef } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { ExternalLink, Github, Play } from 'lucide-react';

interface Project {
  id: string;
  title: string;
  description: string;
  image: string;
  tags: string[];
  githubUrl?: string;
  liveUrl?: string;
  featured?: boolean;
}

interface ProjectCardProps {
  project: Project;
  index: number;
}

export default function ProjectCard({ project, index }: ProjectCardProps) {
  const [isHovered, setIsHovered] = useState(false);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const cardRef = useRef<HTMLDivElement>(null);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    
    const rect = cardRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    
    setMousePosition({ x, y });
  };

  const getTransform = () => {
    if (!isHovered || !cardRef.current) return 'perspective(1000px) rotateX(0deg) rotateY(0deg)';
    
    const rect = cardRef.current.getBoundingClientRect();
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    
    const rotateX = (mousePosition.y - centerY) / 10;
    const rotateY = (centerX - mousePosition.x) / 10;
    
    return `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.02, 1.02, 1.02)`;
  };

  const getGradientPosition = () => {
    if (!cardRef.current) return '50% 50%';
    
    const rect = cardRef.current.getBoundingClientRect();
    const x = (mousePosition.x / rect.width) * 100;
    const y = (mousePosition.y / rect.height) * 100;
    
    return `${x}% ${y}%`;
  };

  return (
    <div
      ref={cardRef}
      className={`relative group transition-all duration-300 ${
        project.featured ? 'md:col-span-2' : ''
      }`}
      style={{ 
        transform: getTransform(),
        transformStyle: 'preserve-3d',
        animationDelay: `${index * 100}ms`
      }}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <Card className="h-full bg-gradient-to-br from-slate-900/40 to-slate-800/40 border-slate-700/30 hover:border-neural-400/50 transition-all duration-300 overflow-hidden relative">
        {/* Animated background overlay */}
        <div
          className="absolute inset-0 opacity-0 group-hover:opacity-20 transition-opacity duration-300 pointer-events-none"
          style={{
            background: `radial-gradient(600px circle at ${getGradientPosition()}, rgba(56, 189, 248, 0.15), transparent 40%)`
          }}
        />
        
        {/* Project Image */}
        <div className="relative overflow-hidden bg-gradient-to-br from-neural-500/20 to-data-500/20 h-48">
          <div className="absolute inset-0 bg-gradient-to-br from-neural-600 to-data-600 opacity-20" />
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="text-6xl text-white/20 font-bold">
              {project.title.charAt(0)}
            </div>
          </div>
          
          {/* Hover overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-background/90 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
            <div className="flex space-x-3">
              {project.liveUrl && (
                <Button size="sm" className="bg-neural-500 hover:bg-neural-600">
                  <Play className="w-4 h-4 mr-2" />
                  Live
                </Button>
              )}
              {project.githubUrl && (
                <Button size="sm" variant="outline" className="border-neural-400/30">
                  <Github className="w-4 h-4 mr-2" />
                  Code
                </Button>
              )}
            </div>
          </div>
          
          {project.featured && (
            <Badge className="absolute top-4 right-4 bg-gradient-to-r from-neural-500 to-data-500 text-white">
              Featured
            </Badge>
          )}
        </div>

        <CardHeader className="relative" style={{ transform: 'translateZ(20px)' }}>
          <CardTitle className="text-xl text-foreground group-hover:text-neural-400 transition-colors">
            {project.title}
          </CardTitle>
          <CardDescription className="text-muted-foreground leading-relaxed">
            {project.description}
          </CardDescription>
        </CardHeader>

        <CardContent className="relative" style={{ transform: 'translateZ(10px)' }}>
          {/* Tech Stack */}
          <div className="flex flex-wrap gap-2 mb-4">
            {project.tags.map((tag, tagIndex) => (
              <Badge
                key={tag}
                variant="secondary"
                className="text-xs bg-slate-700/30 text-slate-300 hover:bg-neural-400/20 hover:text-neural-400 transition-colors"
                style={{ animationDelay: `${(index + tagIndex) * 50}ms` }}
              >
                {tag}
              </Badge>
            ))}
          </div>

          {/* Action Buttons */}
          <div className="flex space-x-3">
            {project.liveUrl && (
              <Button 
                size="sm" 
                className="flex-1 bg-gradient-to-r from-neural-500 to-neural-600 hover:from-neural-600 hover:to-neural-700 group"
              >
                <ExternalLink className="w-4 h-4 mr-2 group-hover:rotate-45 transition-transform" />
                View Live
              </Button>
            )}
            {project.githubUrl && (
              <Button 
                size="sm" 
                variant="outline" 
                className="flex-1 border-neural-400/30 hover:bg-neural-400/10"
              >
                <Github className="w-4 h-4 mr-2" />
                GitHub
              </Button>
            )}
          </div>
        </CardContent>

        {/* Animated border effect */}
        <div className="absolute inset-0 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none">
          <div className="absolute inset-0 rounded-lg bg-gradient-to-r from-neural-400 via-data-400 to-algorithm-400 p-0.5">
            <div className="w-full h-full bg-background rounded-lg" />
          </div>
        </div>
      </Card>
    </div>
  );
}
