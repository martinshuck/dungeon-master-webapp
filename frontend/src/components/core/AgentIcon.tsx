import { Avatar } from '@fluentui/react-components';

function CastleIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" fill="none">
      <path
        d="M4 20V9h3V5h4v4h2V5h4v4h3v11H4Z"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinejoin="round"
      />
      <path d="M9 20v-5h6v5M7 12h2m6 0h2" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
    </svg>
  );
}

interface AgentIconProps {
  alt?: string;
  size?: 'small' | 'medium' | 'large';
  logoUrl?: string;
}

export function AgentIcon({ 
  alt = "AI Assistant", 
  size = 'medium',
  logoUrl
}: AgentIconProps) {
  const sizeMap: Record<string, number> = {
    small: 32,
    medium: 40,
    large: 48,
  };

  return (
    <Avatar
      aria-label={alt}
      image={logoUrl ? { src: logoUrl } : undefined}
      icon={!logoUrl ? <CastleIcon /> : undefined}
      size={sizeMap[size] as 16 | 20 | 24 | 28 | 32 | 36 | 40 | 48 | 56 | 64 | 72 | 96 | 120 | 128}
      color="brand"
      shape="circular"
    />
  );
}
