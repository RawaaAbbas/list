export default function OurList({ posts }) {
  return (
    <div>
      {posts.map((post) => {
        return (
          <div className="person" key={post.id}>
            <img className="img" src={post.image} />
            <div>
              <h4>{post.name}</h4>
              <p>{post.age}</p>
            </div>
          </div>
        );
      })}
    </div>
  );
}
