import {
  Atom,
  Braces,
  Code2,
  Cpu,
  Database,
  FileCode2,
  Flame,
  Gamepad2,
  GitBranch,
  Globe,
  Layers,
  Map as MapIcon,
  Server,
  Webhook,
} from 'lucide-react';

import { GitHubIcon } from './SocialIcon';

interface SkillIconProps {
  iconKey: string;
  className?: string;
}

export function SkillIcon({ iconKey, className = 'h-5 w-5' }: SkillIconProps) {
  switch (iconKey) {
    case 'html':
      return <FileCode2 className={className} />;
    case 'css':
      return <Layers className={className} />;
    case 'javascript':
      return <Braces className={className} />;
    case 'typescript':
      return <Code2 className={className} />;
    case 'react':
      return <Atom className={className} />;
    case 'nodejs':
      return <Server className={className} />;
    case 'laravel':
      return <Globe className={className} />;
    case 'php':
      return <FileCode2 className={className} />;
    case 'api':
      return <Webhook className={className} />;
    case 'postgresql':
      return <Database className={className} />;
    case 'firebase':
      return <Flame className={className} />;
    case 'git':
      return <GitBranch className={className} />;
    case 'github':
      return <GitHubIcon className={className} />;
    case 'maplibre':
      return <MapIcon className={className} />;
    case 'godot':
      return <Gamepad2 className={className} />;
    case 'esp32':
      return <Cpu className={className} />;
    default:
      return <Code2 className={className} />;
  }
}
