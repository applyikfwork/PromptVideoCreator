import ControlPanel from '../ControlPanel';

export default function ControlPanelExample() {
  return (
    <ControlPanel 
      onSettingsChange={(settings) => console.log('Settings changed:', settings)}
    />
  );
}
