import { v4 as uuidv4 } from 'uuid';
import { create } from 'zustand';
import {
  DEFAULT_BACKGROUND_IDEA,
  SAMPLE_BACKGROUND_IDEAS,
  SAMPLE_IMAGES,
  INITIAL_BACKGROUNDS,
} from '../constants';
import type { BackgroundStore, BackgroundCardData } from '../types';

const getRandomItem = <T>(items: ReadonlyArray<T>): T => {
  const randomIndex = Math.floor(Math.random() * items.length);
  return items[randomIndex];
};

const useBackgroundStore = create<BackgroundStore>((set, get) => ({
  isOpen: false,
  backgroundIdea: DEFAULT_BACKGROUND_IDEA,
  ideaHistory: {
    past: [],
    future: [],
  },
  backgrounds: INITIAL_BACKGROUNDS,
  selectedBackgroundId: null,

  openSidebar: (): void => {
    set({ isOpen: true });
  },

  closeSidebar: (): void => {
    set({ isOpen: false });
  },

  setBackgroundIdea: (idea: string): void => {
    const { backgroundIdea, ideaHistory } = get();
    set({
      backgroundIdea: idea,
      ideaHistory: {
        past: [...ideaHistory.past, backgroundIdea],
        future: [],
      },
    });
  },

  regenerateIdea: (): void => {
    const { backgroundIdea, ideaHistory } = get();
    const newIdea = getRandomItem(SAMPLE_BACKGROUND_IDEAS);
    set({
      backgroundIdea: newIdea,
      ideaHistory: {
        past: [...ideaHistory.past, backgroundIdea],
        future: [],
      },
    });
  },

  undoIdea: (): void => {
    const { backgroundIdea, ideaHistory } = get();
    const { past, future } = ideaHistory;

    if (past.length === 0) {
      return;
    }

    const previousIdea = past[past.length - 1];
    const newPast = past.slice(0, -1);

    set({
      backgroundIdea: previousIdea,
      ideaHistory: {
        past: newPast,
        future: [backgroundIdea, ...future],
      },
    });
  },

  redoIdea: (): void => {
    const { backgroundIdea, ideaHistory } = get();
    const { past, future } = ideaHistory;

    if (future.length === 0) {
      return;
    }

    const nextIdea = future[0];
    const newFuture = future.slice(1);

    set({
      backgroundIdea: nextIdea,
      ideaHistory: {
        past: [...past, backgroundIdea],
        future: newFuture,
      },
    });
  },

  generateBackground: (): void => {
    const newBackground: BackgroundCardData = {
      id: uuidv4(),
      imageUrl: getRandomItem(SAMPLE_IMAGES),
      createdAt: new Date(),
      status: 'generating',
      progress: 0,
      timeRemaining: '2 minutes left',
    };

    set((state) => ({
      backgrounds: [newBackground, ...state.backgrounds],
    }));

    simulateBackgroundGeneration(newBackground.id, get);
  },

  setDefaultBackground: (id: string): void => {
    set((state) => ({
      backgrounds: state.backgrounds.map((background) => {
        if (background.status !== 'completed') {
          return background;
        }

        return {
          ...background,
          isDefault: background.id === id,
        };
      }),
    }));
  },

  cloneBackground: (id: string): void => {
    const { backgrounds } = get();
    const sourceBackground = backgrounds.find((bg) => bg.id === id);

    if (sourceBackground === undefined) {
      return;
    }

    const newBackground: BackgroundCardData = {
      id: uuidv4(),
      imageUrl: sourceBackground.imageUrl,
      createdAt: new Date(),
      status: 'generating',
      progress: 0,
      timeRemaining: '2 minutes left',
    };

    set((state) => ({
      backgrounds: [newBackground, ...state.backgrounds],
    }));

    simulateBackgroundGeneration(newBackground.id, get);
  },

  updateBackgroundProgress: (
    id: string,
    progress: number,
    timeRemaining: string
  ): void => {
    set((state) => ({
      backgrounds: state.backgrounds.map((background) => {
        if (background.id !== id || background.status !== 'generating') {
          return background;
        }

        return {
          ...background,
          progress,
          timeRemaining,
        };
      }),
    }));
  },

  completeBackgroundGeneration: (id: string): void => {
    set((state) => ({
      backgrounds: state.backgrounds.map((background) => {
        if (background.id !== id) {
          return background;
        }

        return {
          id: background.id,
          imageUrl: background.imageUrl,
          createdAt: background.createdAt,
          status: 'completed',
          isDefault: false,
        };
      }),
    }));
  },
}));

const simulateBackgroundGeneration = (
  id: string,
  get: () => BackgroundStore
): void => {
  const progressIntervalMs = 50;
  const totalDurationMs = 5000;
  const progressIncrement = 100 / (totalDurationMs / progressIntervalMs);

  let currentProgress = 0;

  const intervalId = setInterval(() => {
    currentProgress = currentProgress + progressIncrement;

    if (currentProgress >= 100) {
      clearInterval(intervalId);
      get().completeBackgroundGeneration(id);
      return;
    }

    const timeRemainingSeconds = Math.ceil(
      ((100 - currentProgress) / 100) * (totalDurationMs / 1000)
    );
    const timeRemainingText =
      timeRemainingSeconds <= 60
        ? `${timeRemainingSeconds} seconds left`
        : `${Math.ceil(timeRemainingSeconds / 60)} minute${Math.ceil(timeRemainingSeconds / 60) > 1 ? 's' : ''} left`;

    get().updateBackgroundProgress(
      id,
      Math.round(currentProgress),
      timeRemainingText
    );
  }, progressIntervalMs);
};

export { useBackgroundStore };
