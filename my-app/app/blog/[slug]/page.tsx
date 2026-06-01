export default async function Blog({ params }: { params: { slug: string } }) {
  // Fetch blog post data based on slug
  // const post = await fetch(`https://api.example.com/posts/${params.slug}`)
  //   .then(res => res.json());
  
  return (
    <article>
      <h2>Blog: {params?.slug}</h2>;
      {/* <h1>{post?.title ?? ""}</h1>
      <div>{post?.content ?? ""}</div> */}
    </article>
  );
}
