import { CircularProgress } from './circular-progress';

interface GeneratingStateProps {
  readonly progress: number;
  readonly timeRemaining: string;
}

const GeneratingState = ({ progress, timeRemaining }: GeneratingStateProps) => {
  return (
    <div className="absolute inset-0 bg-gray-900 rounded-lg flex flex-col items-center justify-center">
      <div className="relative">
        <CircularProgress progress={progress} />
        <div className="absolute inset-0 flex items-center justify-center">
          <span className="text-white text-sm font-medium">{progress}%</span>
        </div>
      </div>
      <span className="text-gray-400 text-xs mt-3">{timeRemaining}</span>
    </div>
  );
};

export { GeneratingState };
