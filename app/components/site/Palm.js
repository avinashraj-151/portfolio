import Image from "next/image"
import Link from "next/link"

/** The picture for a post: its cover, or one of the site's paintings if it has none. */
export function PostPicture({ post, sizes, priority = false, ...rest }) {
  return (
    <figure className={`plate-art ${post.cover ? "photo" : post.color}`} {...rest}>
      {post.cover ? (
        <Image src={post.cover} alt="" width={880} height={550} sizes={sizes} priority={priority} />
      ) : (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={`/art/${post.art}.svg`} alt="" width={480} height={340} />
      )}
    </figure>
  )
}

/** One post as a leaf of a palm-leaf book. The first one on the page is larger. */
export default function Palm({ post, first = false, as: Heading = "h2" }) {
  return (
    <li className={`palm ${first ? "first" : ""}`}>
      <Link href={`/blog/${post.slug || post.id}`}>
        <div>
          <Heading>{post.title}</Heading>
          {post.summary && <p>{post.summary}</p>}
          <p className="dated">{post.date && `${post.date}, `}{post.minutes} minute read</p>
        </div>
        <PostPicture post={post} priority={first} sizes={first ? "(max-width: 900px) 90vw, 480px" : "(max-width: 900px) 40vw, 260px"} />
      </Link>
    </li>
  )
}
