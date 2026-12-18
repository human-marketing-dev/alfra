/* Cada video de `public/video/` lleva al lado su primer cuadro en webp
   (`<nombre>-poster.webp`, sacado del propio video con ffmpeg). Se pinta
   debajo del video y como `poster`, así lo primero que se ve es el mismo
   cuadro con el que arranca el video, no otra foto. Al cambiar un video,
   regenerar su poster:
   ffmpeg -i public/video/X.mp4 -frames:v 1 -c:v libwebp -quality 82 public/video/X-poster.webp */
export function posterDe(video: string): string {
  return video.replace(/\.mp4$/, "-poster.webp");
}
