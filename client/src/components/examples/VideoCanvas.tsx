import VideoCanvas from '../VideoCanvas';

export default function VideoCanvasExample() {
  return (
    <VideoCanvas 
      width={640} 
      height={360}
      onRender={() => console.log('Render clicked')}
    />
  );
}
