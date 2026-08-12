
import { useNavigate } from 'react-router-dom';
import { projects } from '@/lib/projectsData';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';

const ProjectsPage = () => {
  const navigate = useNavigate();

  const handleViewProject = (project) => {
    // Navigate to the playground/editor and pass the code
    // We'll use URL state to pass the code to avoid cluttering the URL
    navigate('/code-playground', { state: { code: project.code, language: project.language } });
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold tracking-tight">Project Showcase</h1>
        <p className="text-lg text-muted-foreground mt-2">
          Explore these example projects to see what you can build. Click "View Project" to load the code into the playground.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {projects.map((project) => (
          <Card key={project.id} className="flex flex-col">
            <CardHeader>
              <div className="flex justify-between items-start">
                <CardTitle>{project.title}</CardTitle>
                <Badge variant="outline">{project.language}</Badge>
              </div>
              <CardDescription className="pt-2">{project.description}</CardDescription>
            </CardHeader>
            <CardContent className="flex-grow">
              {/* We could add a small code snippet preview here in the future */}
            </CardContent>
            <CardFooter>
              <Button onClick={() => handleViewProject(project)} className="w-full">
                View Project
              </Button>
            </CardFooter>
          </Card>
        ))}
      </div>
    </div>
  );
};

export default ProjectsPage;
