# VYBZ cinematic scroll assets

The homepage hero is a scroll-controlled MP4 film. GSAP ScrollTrigger maps page progress to the video's currentTime, so scrolling down advances the film and scrolling up rewinds it.

## Add the VYBZ-owned film

1. Place an original/licensed MP4 at `public/media/vybz/scroll-film.mp4`.
2. Update the `FILM` constant in `app/components/ScrollFilm.tsx` to `/media/vybz/scroll-film.mp4`.
3. Keep the file short (roughly 8–15 seconds), landscape 16:9, H.264 video, no audio required.
4. Use a matching compressed poster image in `public/media/vybz/scroll-film-poster.webp` and update the video poster path.

## Optional frame-sequence preparation

For a frame-by-frame canvas version, prepare WebP frames from a source video with FFmpeg:

```bash
mkdir -p public/media/vybz/frames
ffmpeg -i source.mp4 -vf "fps=24,scale=1600:-1:flags=lanczos" -c:v libwebp -quality 78 public/media/vybz/frames/frame_%04d.webp
```

Aim for a compact sequence and test mobile bandwidth before committing many frames. Only use footage and images you own or are licensed to use.

## Current state

The hero currently uses a remote sample MP4. Replace it with the VYBZ-owned film before public launch. No supplied video or frame sequence has been added to this repository yet.
