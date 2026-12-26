// GitHub Pages can't resize images, so serve the original file under the base path.
export default function pagesImageLoader({ src }: { src: string }) {
  return `${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}${src}`;
}
