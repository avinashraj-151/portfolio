import Link from "next/link"
import { PostPicture } from "./Palm"

/** The newest post on the home page: title and summary, with its picture beside it. */
export default function PostTeaser({ post }) {
  return (
    <article className="post">
      <Link href={`/blog/${post.slug || post.id}`}>
        <div>
          <h2>{post.title}</h2>
          <p className="lead">{post.summary}</p>
          <p>{post.date && `${post.date}, `}{post.minutes} minute read</p>
        </div>
        <PostPicture post={post} sizes="(max-width: 860px) 100vw, 440px" />
      </Link>
    </article>
  )
}
