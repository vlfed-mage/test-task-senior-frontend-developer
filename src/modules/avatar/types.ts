type BackgroundStatus = 'idle' | 'generating' | 'completed';

interface BackgroundCardDataBase {
  readonly id: string;
  readonly imageUrl: string;
  readonly createdAt: Date;
}

interface BackgroundCardDataIdle extends BackgroundCardDataBase {
  readonly status: 'idle';
}

interface BackgroundCardDataGenerating extends BackgroundCardDataBase {
  readonly status: 'generating';
  readonly progress: number;
  readonly timeRemaining: string;
}

interface BackgroundCardDataCompleted extends BackgroundCardDataBase {
  readonly status: 'completed';
  readonly isDefault: boolean;
}

type BackgroundCardData =
  | BackgroundCardDataIdle
  | BackgroundCardDataGenerating
  | BackgroundCardDataCompleted;

interface BackgroundIdeaHistory {
  readonly past: ReadonlyArray<string>;
  readonly future: ReadonlyArray<string>;
}

interface BackgroundState {
  readonly isOpen: boolean;
  readonly backgroundIdea: string;
  readonly ideaHistory: BackgroundIdeaHistory;
  readonly backgrounds: ReadonlyArray<BackgroundCardData>;
  readonly selectedBackgroundId: string | null;
}

interface BackgroundActions {
  readonly openSidebar: () => void;
  readonly closeSidebar: () => void;
  readonly setBackgroundIdea: (idea: string) => void;
  readonly regenerateIdea: () => void;
  readonly undoIdea: () => void;
  readonly redoIdea: () => void;
  readonly generateBackground: () => void;
  readonly setDefaultBackground: (id: string) => void;
  readonly cloneBackground: (id: string) => void;
  readonly updateBackgroundProgress: (
    id: string,
    progress: number,
    timeRemaining: string
  ) => void;
  readonly completeBackgroundGeneration: (id: string) => void;
}

type BackgroundStore = BackgroundState & BackgroundActions;

export type {
  BackgroundStatus,
  BackgroundCardData,
  BackgroundCardDataIdle,
  BackgroundCardDataGenerating,
  BackgroundCardDataCompleted,
  BackgroundIdeaHistory,
  BackgroundState,
  BackgroundActions,
  BackgroundStore,
};
