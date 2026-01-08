import {
  BackgroundSidebar,
  ChangeBackgroundButton,
} from './modules/avatar';

export const App = () => {
  return (
    <div className="min-h-screen flex items-center justify-center">
      <ChangeBackgroundButton />
      <BackgroundSidebar />
    </div>
  );
};
