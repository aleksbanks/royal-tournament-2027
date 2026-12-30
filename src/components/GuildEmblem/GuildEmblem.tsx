import { ImagePlaceholder } from '@/components/ImagePlaceholder/ImagePlaceholder';
import { IMAGE_PATHS } from '@/lib/images';
import type { GuildId } from '@/types/tournament';
import styles from './GuildEmblem.module.css';

type GuildEmblemProps = {
  guildId: GuildId;
  guildName: string;
  size?: 'sm' | 'md' | 'lg';
  variant?: 'framed' | 'plain';
};

/**
 * Guild crest placeholder with a reserved square aspect ratio.
 */
export function GuildEmblem({
  guildId,
  guildName,
  size = 'md',
  variant = 'framed',
}: GuildEmblemProps) {
  return (
    <div className={`${styles.emblem} ${styles[size]}`} data-guild={guildId}>
      <ImagePlaceholder
        src={IMAGE_PATHS.guilds[guildId]}
        alt={`Герб гильдии ${guildName}`}
        aspectRatio="1 / 1"
        label="Герб"
        variant={variant}
      />
    </div>
  );
}
