import { useState } from 'react';
import JsonEditor from '../JsonEditor';

export default function JsonEditorExample() {
  const [json, setJson] = useState(`{
  "title": "My Vacation",
  "theme": "Cinematic",
  "fps": 30,
  "clips": []
}`);

  return (
    <JsonEditor 
      value={json} 
      onChange={setJson}
      onValidationChange={(valid) => console.log('Valid:', valid)}
    />
  );
}
