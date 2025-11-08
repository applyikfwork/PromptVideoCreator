import FileUploadZone from '../FileUploadZone';

export default function FileUploadZoneExample() {
  return (
    <FileUploadZone 
      onFilesAdded={(files) => console.log('Files added:', files)} 
    />
  );
}
