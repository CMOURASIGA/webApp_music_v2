export const extractDriveFolderId = (input: string): string => {
  if (!input) return '';
  
  // Match standard ID pattern (approximate)
  const idPattern = /^[a-zA-Z0-9_-]{25,}$/;
  if (idPattern.test(input)) return input;

  // Match URL
  // https://drive.google.com/drive/folders/1234567890abcdef...
  // https://drive.google.com/drive/u/0/folders/1234567890abcdef...
  const urlPattern = /\/folders\/([a-zA-Z0-9_-]+)/;
  const match = input.match(urlPattern);
  
  return match ? match[1] : '';
};
