export async function getPosts() {
  const res = await fetch("http://geekgadgethub.atwebpages.com/wp-json/wp/v2/posts");
  return res.json();
}

export async function getProducts() {
  const res = await fetch("http://geekgadgethub.atwebpages.com/wp-json/atkp/v1/products");
  return res.json();
}
