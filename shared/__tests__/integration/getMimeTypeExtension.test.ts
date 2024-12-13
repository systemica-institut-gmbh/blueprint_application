import { describe, it, expect } from 'vitest';
import { getMimeTypeFromExtension } from '../../utils/getMimeTypeExtension'; 
describe('getMimeType', () => {
  it('should return the correct MIME type for .jpg', () => {
    const mimeType = getMimeTypeFromExtension('.jpg');
    expect(mimeType).toBe('image/jpeg');
  });
  it('should return the correct MIME type for .png', () => {
    const mimeType = getMimeTypeFromExtension('.png');
    expect(mimeType).toBe('image/png');
  });
  
});