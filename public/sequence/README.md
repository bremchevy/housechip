# Image Sequence Directory

Place your house deconstruction image sequence in this directory.

## Naming Convention

Name your images as:
- `frame_0.webp`
- `frame_1.webp`
- `frame_2.webp`
- ... and so on

## Requirements

- **Format**: WebP (recommended for best performance) or PNG
- **Naming**: Must follow `frame_[index].webp` pattern starting from 0
- **Background**: Images should have a white/off-white background that matches the page background (#ffffff)
- **Aspect Ratio**: Maintain consistent aspect ratio across all frames
- **Resolution**: Recommended 1920x1080 or higher for desktop, but ensure consistent dimensions

## Frame Count

The application will automatically detect the number of frames by checking for sequential files. You can also manually set the `DEFAULT_FRAME_COUNT` in `src/app/page.tsx` if needed.

## Example Sequence

Your sequence should show:
1. **0-30%**: House fully assembled
2. **30-60%**: House deconstructing (panels separating)
3. **60-90%**: House fully deconstructed (panels floating)
4. **90-100%**: House reassembling

## Tips

- Use an eyedropper tool to match the exact background color from your images to ensure seamless blending
- Optimize images for web (compress WebP files)
- Ensure smooth transitions between frames for best scroll experience

