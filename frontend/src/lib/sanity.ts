import createClient from "node_modules/@sanity/client";
import imageUrlBuilder from "node_modules/@sanity/image-url";

export const sanityClient = createClient({
  projectId: "5p9x0hx0",
  dataset: "production",
  apiVersion: "2023-05-03",
  useCdn: false,
});

export const sanityFetch = async <T = any>(query: string, params?: object) => {
  try {
    const result = await sanityClient.fetch(query, params || {});
    return result as T;
  } catch (error) {
    console.error("Sanity fetch error:", error);
    return null;
  }
};

export const urlFor = (source: any) => imageUrlBuilder(source);