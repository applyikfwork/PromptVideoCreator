import ProgressIndicator from '../ProgressIndicator';

export default function ProgressIndicatorExample() {
  return (
    <ProgressIndicator 
      progress={65}
      status="Rendering video..."
      isActive={true}
    />
  );
}
