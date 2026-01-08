import { Button } from '@components/ui/button';
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
} from '@components/ui/sheet';
import { Textarea } from '@components/ui/textarea';
import AiIcon from '@/assets/svg/ai.svg?react';
import SparkleIcon from '@/assets/svg/sparkle.svg?react';
import UndoIcon from '@/assets/svg/action_back.svg?react';
import RedoIcon from '@/assets/svg/action_next.svg?react';
import { GENERATION_CREDIT_COST } from '../constants';
import { useBackgroundStore } from '../store';
import { BackgroundCard } from './background-card';

const BackgroundSidebar = () => {
  const {
    isOpen,
    closeSidebar,
    backgroundIdea,
    setBackgroundIdea,
    regenerateIdea,
    undoIdea,
    redoIdea,
    ideaHistory,
    backgrounds,
    generateBackground,
    setDefaultBackground,
    cloneBackground,
  } = useBackgroundStore();

  const canUndo = ideaHistory.past.length > 0;
  const canRedo = ideaHistory.future.length > 0;

  const handleTextareaChange = (
    event: React.ChangeEvent<HTMLTextAreaElement>
  ): void => {
    setBackgroundIdea(event.target.value);
  };

  return (
    <Sheet open={isOpen} onOpenChange={closeSidebar}>
      <SheetContent side="right" className="w-full sm:max-w-md overflow-y-auto">
        <SheetHeader className="mb-6">
          <SheetTitle className="text-xl font-semibold">
            Change background
          </SheetTitle>
        </SheetHeader>

        <div className="space-y-6">
          <div>
            <h3 className="text-sm font-medium mb-3">Background idea</h3>
            <div className="border border-gray-200 rounded-lg p-4">
              <Textarea
                value={backgroundIdea}
                onChange={handleTextareaChange}
                className="border-0 p-0 resize-none focus-visible:ring-0 shadow-none min-h-[100px]"
                placeholder="Describe your background idea..."
              />
              <div className="flex items-center justify-between mt-4 pt-3 border-t border-gray-100">
                <button
                  onClick={regenerateIdea}
                  className="flex items-center gap-2 text-sm text-gray-600 hover:text-gray-900 transition-colors"
                >
                  <AiIcon className="w-4 h-4" />
                  <span>Regenerate</span>
                </button>
                <div className="flex items-center gap-1">
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={undoIdea}
                    disabled={!canUndo}
                    className="h-8 w-8 text-gray-400 hover:text-gray-600"
                    aria-label="Undo"
                  >
                    <UndoIcon className="w-4 h-4" />
                  </Button>
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={redoIdea}
                    disabled={!canRedo}
                    className="h-8 w-8 text-gray-400 hover:text-gray-600"
                    aria-label="Redo"
                  >
                    <RedoIcon className="w-4 h-4" />
                  </Button>
                </div>
              </div>
            </div>
          </div>

          <Button
            onClick={generateBackground}
            className="w-full bg-gray-900 hover:bg-gray-800 text-white rounded-full py-6"
          >
            <SparkleIcon className="w-4 h-4" />
            <span>Generate BG for {GENERATION_CREDIT_COST} credit</span>
          </Button>

          <div>
            <h3 className="text-sm font-medium mb-4">Your backgrounds</h3>
            <div className="grid grid-cols-3 gap-3">
              {backgrounds.map((card) => (
                <BackgroundCard
                  key={card.id}
                  card={card}
                  onSetDefault={setDefaultBackground}
                  onClone={cloneBackground}
                />
              ))}
            </div>
          </div>
        </div>
      </SheetContent>
    </Sheet>
  );
};

export { BackgroundSidebar };
