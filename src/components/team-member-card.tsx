import Image from 'next/image';
import { Card, CardContent, CardFooter, CardHeader } from '@/components/ui/card';
import { Github, Linkedin, Mail } from 'lucide-react';
import { Button } from '@/components/ui/button';
import type { TeamMember } from '@/lib/types';

type TeamMemberCardProps = {
  member: TeamMember;
};

export default function TeamMemberCard({ member }: TeamMemberCardProps) {
  return (
    <Card className="text-center flex flex-col items-center pt-8 pb-6 h-full">
      <CardHeader className="p-0">
        <div className="relative h-32 w-32 rounded-full overflow-hidden">
          <Image
            src={member.avatar.imageUrl}
            alt={member.name}
            fill
            className="object-cover"
            data-ai-hint={member.avatar.imageHint}
          />
        </div>
      </CardHeader>
      <CardContent className="flex-1 mt-4">
        <h3 className="text-xl font-headline font-bold">{member.name}</h3>
        <p className="text-primary font-medium">{member.role}</p>
        <p className="text-sm text-muted-foreground mt-2">{member.expertise}</p>
      </CardContent>
      <CardFooter className="mt-4 flex gap-2">
        {member.socials.linkedin && (
          <Button variant="outline" size="icon" asChild>
            <a href={member.socials.linkedin} target="_blank" rel="noopener noreferrer">
              <Linkedin className="h-4 w-4" />
              <span className="sr-only">LinkedIn</span>
            </a>
          </Button>
        )}
        {member.socials.github && (
          <Button variant="outline" size="icon" asChild>
            <a href={member.socials.github} target="_blank" rel="noopener noreferrer">
              <Github className="h-4 w-4" />
              <span className="sr-only">GitHub</span>
            </a>
          </Button>
        )}
        {member.socials.email && (
          <Button variant="outline" size="icon" asChild>
            <a href={member.socials.email}>
              <Mail className="h-4 w-4" />
              <span className="sr-only">Email</span>
            </a>
          </Button>
        )}
      </CardFooter>
    </Card>
  );
}
