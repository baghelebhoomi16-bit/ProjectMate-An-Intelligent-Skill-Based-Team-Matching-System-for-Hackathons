import React from 'react';
import { Link } from 'react-router-dom';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '../ui/card.js';
import { Button } from '../ui/button.js';
import { Badge } from '../ui/badge.js';
import { Tooltip, TooltipContent, TooltipTrigger } from '../ui/tooltip.js';
import { Rocket, Users, MessageSquare, ArrowRight, CheckCircle, XCircle } from 'lucide-react';

/**
 * ProjectCard displays a project with match score, tags, and actions.
 * Props:
 * - project: object containing id, title, description, eventName, status, techStack (array), neededRoles (array), matchScore (0-100)
 */
export function ProjectCard({ project }) {
  const {
    id,
    title,
    description,
    eventName,
    status,
    techStack = [],
    neededRoles = [],
    matchScore = 0,
  } = project;

  // Badge colors based on status
  const statusVariant = status === 'OPEN' ? 'success' : 'secondary';

  // Generate icebreaker prompts (static for demo)
  const icebreakers = [
    `Hi! I have experience with the backend stack you need—would love to join.`,
    `Hello, I'm skilled in ${techStack.slice(0, 2).join(', ')} and can contribute.`,
    `Hey team, I can help with ${neededRoles.slice(0, 2).join(', ')} roles.`,
  ];

  return (
    <Card className="border-zinc-800 bg-[#16171b]/90 hover:border-zinc-700 transition-all flex flex-col justify-between shadow-lg">
      <CardHeader className="space-y-2">
        <div className="flex items-center justify-between">
          <Badge variant={statusVariant} className="text-[10px]">
            {status}
          </Badge>
          {/* Match Score Badge */}
          <Tooltip>
            <TooltipTrigger asChild>
              <Badge variant="outline" className="border-forest-500 text-forest-400 bg-forest-950/40 text-[10px]">
                {matchScore}% Match
              </Badge>
            </TooltipTrigger>
            <TooltipContent side="left" className="bg-zinc-900 text-white">
              <p>Matches your skills: {project.matchDetails || 'N/A'}</p>
            </TooltipContent>
          </Tooltip>
        </div>
        <CardTitle className="text-base sm:text-lg line-clamp-1">{title}</CardTitle>
        {eventName && (
          <div className="text-xs font-semibold text-rose-400">{eventName}</div>
        )}
        <CardDescription className="line-clamp-2 text-xs">{description}</CardDescription>
      </CardHeader>
      <CardContent className="space-y-3 pt-0">
        {/* Tech Stack */}
        <div className="flex flex-wrap gap-1">
          {techStack.map((tech) => (
            <Badge key={tech} variant="secondary" className="text-[9px] bg-rose-950/30 border-rose-500/30 text-rose-300">
              {tech}
            </Badge>
          ))}
        </div>
        {/* Needed Roles */}
        {neededRoles.length > 0 && (
          <div className="flex flex-wrap gap-1">
            {neededRoles.map((role) => (
              <Badge key={role} variant="outline" className="border-crimson-500 text-crimson-400 text-[9px]">
                Needs: {role}
              </Badge>
            ))}
          </div>
        )}
        {/* Action Buttons */}
        <div className="flex gap-2">
          <Button size="sm" variant="default" className="gap-1.5 text-xs">
            Request to Join
          </Button>
          <DropdownMenu>
            {/* Simple dropdown for icebreakers */}
            <DropdownMenuTrigger asChild>
              <Button size="sm" variant="outline" className="gap-1.5 text-xs">
                Quick Chat
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent className="bg-zinc-900 text-white" side="bottom" align="start">
              {icebreakers.map((msg, idx) => (
                <DropdownMenuItem key={idx} onSelect={() => console.log('Send icebreaker:', msg)}>
                  {msg}
                </DropdownMenuItem>
              ))}
            </DropdownMenuContent>
          </DropdownMenu>
          <Link to={`/projects/${id}`} className="ml-auto">
            <Button size="sm" variant="secondary" className="gap-1.5 text-xs">
              View Project
              <ArrowRight className="h-3.5 w-3.5" />
            </Button>
          </Link>
        </div>
      </CardContent>
    </Card>
  );
}
