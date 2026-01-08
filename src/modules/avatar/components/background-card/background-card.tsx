import clsx from 'clsx';
import { If } from 'vite-plugin-react-control-statements';
import type {
  BackgroundCardData,
  BackgroundCardDataGenerating,
} from '../../types';
import { DefaultBadge } from './default-badge';
import { GeneratingState } from './generating-state';
import { HoverOverlay } from './hover-overlay';

interface BackgroundCardProps {
  readonly card: BackgroundCardData;
  readonly onSetDefault: (id: string) => void;
  readonly onClone: (id: string) => void;
}

const BackgroundCard = ({
  card,
  onSetDefault,
  onClone,
}: BackgroundCardProps) => {
  const isCompleted = card.status === 'completed';
  const isGenerating = card.status === 'generating';
  const isDefault = isCompleted && card.isDefault;

  const handleClick = (): void => {
    if (isCompleted && !card.isDefault) {
      onSetDefault(card.id);
    } else if (isCompleted) {
      onClone(card.id);
    }
  };

  return (
    <div
      className={clsx(
        'relative aspect-[3/4] rounded-lg overflow-hidden cursor-pointer group',
        isDefault && 'border-2 border-black'
      )}
      onClick={handleClick}
    >
      <img
        src={card.imageUrl}
        alt="Background"
        className={`w-full h-full object-cover ${isGenerating ? 'opacity-30' : ''}`}
      />

      <If condition={isGenerating}>
        <GeneratingState
          progress={(card as BackgroundCardDataGenerating).progress}
          timeRemaining={(card as BackgroundCardDataGenerating).timeRemaining}
        />
      </If>

      <If condition={isCompleted && card.isDefault}>
        <DefaultBadge />
      </If>

      <If condition={isCompleted && !card.isDefault}>
        <HoverOverlay label="Set as default" />
      </If>

      <If condition={isCompleted && card.isDefault}>
        <HoverOverlay label="Clone" />
      </If>
    </div>
  );
};

export { BackgroundCard };
